---
title: "AI-Driven Investment Advisory System"
slug: "ai-investment-advisory-system"
tagline: "Quantitative ML pipeline that fuses walk-forward forecasting, financial NLP sentiment, and geopolitical event studies into Black-Litterman optimization, with PPO/SAC reinforcement-learning rebalancing."
domain: "Machine Learning | Quantitative Finance"
date_range: "2026"
role: "Not specified in sources [VERIFY]"
status: "Completed"
tech_stack: ["Python", "XGBoost", "LightGBM", "PyTorch", "LSTM", "Temporal Transformers", "PPO", "SAC", "Black-Litterman", "SHAP"]
repo_url: ""
featured: false
---

# AI-Driven Investment Advisory System

> A multi-source quantitative pipeline that turns forecasts, financial-news sentiment, and geopolitical event signals into Black-Litterman portfolio views and learns sequential rebalancing as a reinforcement-learning problem.

## Overview & Problem

Portfolio construction typically leans on a single signal family and ignores the cost of trading between allocations. This project combines three independent evidence streams — price forecasting, financial NLP sentiment, and geopolitical event studies — into a coherent set of expected-return views, then formulates sequential rebalancing as a Markov Decision Process so transaction costs and drawdowns are priced into the policy rather than handled as an afterthought.

## Architecture & Approach

- **Return forecasting.** A walk-forward forecasting layer combines four model families — **XGBoost**, **LightGBM**, **LSTM**, and **Temporal Transformers** — with expanding or rolling re-estimation and chronological out-of-sample evaluation.
- **Alternative signals.** Financial news is scored with an NLP sentiment layer, and geopolitical events are quantified through event studies producing abnormal returns and cumulative abnormal returns (**AR/CAR**).
- **Portfolio optimisation.** The forecast, sentiment, and event views feed into a **Black-Litterman** optimiser that blends model views with a market-equilibrium prior.
- **Reinforcement-learning rebalancing.** Sequential rebalancing is modelled as a **Markov Decision Process** solved with **PPO** and **SAC**, with transaction-cost and drawdown penalties in the objective.
- **Attribution and validation.** **SHAP** values explain model contributions, and the entire pipeline is evaluated through chronological out-of-sample backtesting rather than random splits.

## Key Highlights & Metrics

- **Multi-source signal architecture:** Walk-forward forecasting (XGBoost, LightGBM, LSTM, Temporal Transformers) + financial NLP sentiment + geopolitical AR/CAR event studies feeding Black-Litterman optimisation.
- **RL formulation of rebalancing:** Sequential rebalancing as an MDP with PPO/SAC, incorporating transaction-cost and drawdown penalties.
- **Explainability and anti-leakage evaluation:** SHAP attribution plus chronological out-of-sample backtesting.
- **No published performance numbers:** Return, Sharpe, drawdown, and backtest metrics are not documented in the CV or local portfolio sources.

## Tech Stack

- **Languages:** Python
- **Frameworks & Libraries:** XGBoost, LightGBM, PyTorch, LSTM, Temporal Transformers, PPO, SAC (reinforcement learning), Black-Litterman optimisation, SHAP, financial NLP sentiment tooling
- **Tools / Infrastructure:** Walk-forward validation, chronological out-of-sample backtesting, AR/CAR event-study analysis

## Links & Media

- Repository: `[ADD LINK]`
- Assets / Screenshots found: None in the local sources (CV-only project)

## Notes / Verification Needed

- **[VERIFY] Source is CV-only:** No repository URL, live demo, report, chart, or portfolio write-up was found in the local sources.
- **[VERIFY] Missing metrics:** No backtest returns, risk metrics, Sharpe ratio, drawdown figures, asset universe, or data time range are documented.
- **[VERIFY] Role and team:** The CV does not say whether this was solo or team work, nor which modules Mohamed owned.
- **[VERIFY] Acronym expansion:** "SAC" is not expanded in the CV (commonly Soft Actor-Critic); "AR/CAR" is taken as abnormal return / cumulative abnormal return; confirm before publishing.
- **[VERIFY] Status:** CV lists the project under 2026 with no "Present" marker; treated as Completed.
