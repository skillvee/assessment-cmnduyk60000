# Ranking Pipeline Architecture

Our ranking system processes millions of events per second. The pipeline follows these stages:

1. **Prediction**: The multi-modal model scores candidates.
2. **Logging**: Prediction features and weights are logged via the `ranker_logs` table.
3. **User Action**: Interactions (likes, comments, shares) are logged via the `user_actions` table.
4. **Join Layer**: An offline ETL joins actions to ranker logs using `request_id`.

### The 4-Hour Join Window

**CRITICAL**: Our offline ETL only looks for user actions within a 4-hour window of the ranking event. If actions arrive later, or if ranking logs are delayed by the infra, the join fails. These failed joins are moved to the `orphan_events` table.

### Known Gaps
- High p99 latency in the multi-modal feature fetcher can delay ranking logs.
- The current MSI query in `src/lib/queries/msi_calculation.sql` does not yet scan the `orphan_events` table.