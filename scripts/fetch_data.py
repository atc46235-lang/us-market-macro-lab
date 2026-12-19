#!/usr/bin/env python3
"""Fetch ~20-year (2007-present) public US macro/market data and write docs/data/macro.json.

Only uses public market indices/ETFs (SPY, QQQ, HYG, ^IRX, ^TNX, ^VIX, ^VIX3M,
DX-Y.NYB, GLD, RSP, CL=F). Contains zero personal portfolio or account data.
"""

from __future__ import annotations

import datetime as dt
import json
from pathlib import Path

import pandas as pd
import yfinance as yf

TICKERS = [
    "SPY",
    "QQQ",
    "HYG",
    "^IRX",
    "^TNX",
    "^VIX",
    "^VIX3M",
    "DX-Y.NYB",
    "GLD",
    "RSP",
    "CL=F",
    "IEI",
]
START_DATE = "2007-04-11"  # Earliest aligned date when HYG launched
OUT_PATH = Path(__file__).resolve().parent.parent / "docs" / "data" / "macro.json"


def _extract_close_df(raw: pd.DataFrame) -> pd.DataFrame:
    if isinstance(raw.columns, pd.MultiIndex):
        close = raw["Close"].copy()
    else:
        close = raw[["Close"]].copy()
    close = close[[t for t in TICKERS if t in close.columns]]
    if close.index.tz is not None:
        close.index = close.index.tz_localize(None)
    return close.sort_index()


def build_payload() -> dict:
    daily_raw = yf.download(
        TICKERS,
        start=START_DATE,
        interval="1d",
        auto_adjust=False,
        progress=False,
        group_by="column",
    )
    daily = _extract_close_df(daily_raw)
    daily = daily.ffill().dropna()

    if len(daily) < 1000:
        raise RuntimeError(f"Expected >= 1000 aligned daily rows, got {len(daily)}")

    last_row = daily.iloc[-1]
    prev_row = daily.iloc[-2]
    as_of = daily.index[-1].strftime("%Y-%m-%d")

    def pct_chg(curr: float, prev: float) -> float:
        return round(((curr - prev) / prev) * 100.0, 2) if prev else 0.0

    lookback_60 = daily.iloc[max(0, len(daily) - 61)]
    hyg_12w_pct = pct_chg(float(last_row["HYG"]), float(lookback_60["HYG"]))
    irx_12w_diff = round(float(last_row["^IRX"]) - float(lookback_60["^IRX"]), 2)

    spy_sma200 = round(float(daily["SPY"].tail(200).mean()), 2)
    qqq_sma200 = round(float(daily["QQQ"].tail(200).mean()), 2)

    vix_val = float(last_row["^VIX"])
    vix3m_val = float(last_row["^VIX3M"])
    vix_ratio = round(vix_val / vix3m_val, 3) if vix3m_val else 0.0
    iei_val = float(last_row["IEI"])
    hyg_iei = round(float(last_row["HYG"]) / iei_val, 4) if iei_val else 0.0

    latest = {
        "date": as_of,
        "spy": round(float(last_row["SPY"]), 2),
        "spy_chg_pct": pct_chg(float(last_row["SPY"]), float(prev_row["SPY"])),
        "spy_sma200": spy_sma200,
        "qqq": round(float(last_row["QQQ"]), 2),
        "qqq_chg_pct": pct_chg(float(last_row["QQQ"]), float(prev_row["QQQ"])),
        "qqq_sma200": qqq_sma200,
        "hyg": round(float(last_row["HYG"]), 2),
        "hyg_chg_pct": pct_chg(float(last_row["HYG"]), float(prev_row["HYG"])),
        "hyg_12w_pct": hyg_12w_pct,
        "irx": round(float(last_row["^IRX"]), 2),
        "irx_12w_diff": irx_12w_diff,
        "tnx": round(float(last_row["^TNX"]), 2),
        "vix": round(vix_val, 2),
        "vix3m": round(vix3m_val, 2),
        "vix_ratio": vix_ratio,
        "dxy": round(float(last_row["DX-Y.NYB"]), 2),
        "gld": round(float(last_row["GLD"]), 2),
        "rsp": round(float(last_row["RSP"]), 2),
        "oil": round(float(last_row["CL=F"]), 2),
        "iei": round(iei_val, 2),
        "hyg_iei": hyg_iei,
    }

    weekly_df = daily.resample("W-FRI").last().dropna()
    weekly_rows = []
    for idx, row in weekly_df.iterrows():
        row_date = idx.strftime("%Y-%m-%d")
        vix_r = round(float(row["^VIX"]) / float(row["^VIX3M"]), 3)
        weekly_rows.append(
            [
                row_date,
                round(float(row["SPY"]), 2),
                round(float(row["QQQ"]), 2),
                round(float(row["HYG"]), 2),
                round(float(row["^IRX"]), 2),
                round(float(row["^TNX"]), 2),
                round(float(row["^VIX"]), 2),
                vix_r,
                round(float(row["DX-Y.NYB"]), 2),
                round(float(row["GLD"]), 2),
                round(float(row["RSP"]), 2),
                round(float(row["CL=F"]), 2),
                round(float(row["IEI"]), 2),
            ]
        )

    if weekly_rows:
        weekly_rows[-1][0] = as_of

    return {
        "updated_at": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "as_of": as_of,
        "source": "Yahoo Finance (SPY, QQQ, HYG, IEI, ^IRX, ^TNX, ^VIX, ^VIX3M, DXY, GLD, RSP, CL=F)",
        "columns": [
            "date",
            "spy",
            "qqq",
            "hyg",
            "irx",
            "tnx",
            "vix",
            "vix_ratio",
            "dxy",
            "gld",
            "rsp",
            "oil",
            "iei",
        ],
        "latest": latest,
        "weekly": weekly_rows,
    }


def main() -> None:
    payload = build_payload()
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(
        json.dumps(payload, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    print(
        f"Wrote {len(payload['weekly'])} weekly rows ({payload['weekly'][0][0]} -> {payload['as_of']}) to {OUT_PATH}"
    )


if __name__ == "__main__":
    main()
