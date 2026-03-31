# Feed Ranking Analyzer

Welcome to the Feed Ranking team! This repository contains the analysis pipelines, SQL queries, and internal dashboard code for evaluating our ranking model experiments. 

## Quick Setup

1. **Environment**: Copy the example env file and update your keys.
   bash
   cp .env.example .env
   
2. **Database**: We use Prisma to interface with our metadata store.
   bash
   npm install
   npx prisma db push
   
3. **Dev Server**: Launch the analysis dashboard.
   bash
   npm run dev
   

## Project Structure

- `docs/architecture/`: Details on our ranking pipeline and the event-join logic.
- `src/lib/queries/`: Presto/Hive SQL queries for MSI and TTS calculations.
- `src/analysis/`: Python-based notebooks and scripts for demographic deep-dives.
- `src/app/api/`: Dashboard endpoints for real-time experiment tracking.

## Your Team

- **Elena Vance** (EM): Contact for ecosystem health metrics and MSI guardrails.
- **Amara Okafor** (PM): Contact for product strategy and demographic insights.
- **Hiroshi Tanaka** (Staff Infra): Contact for logging pipeline issues and ranker latency.

## Ongoing Work

We are currently evaluating **Experiment v4.2 (Multi-modal Feed)**. Please see [Issue #1](/issues/1) for the current blockers regarding the MSI guardrail breach. Refer to `docs/architecture/ranking-pipeline.md` for context on the 4-hour event join window before modifying SQL queries.

## Useful Commands
- `npm run dev`: Start dashboard
- `npm run test`: Run metrics validation suite
- `npx prisma studio`: View experiment metadata