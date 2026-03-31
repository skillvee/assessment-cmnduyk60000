-- Diagnostic query to check the volume of orphan events
-- Use this to verify Hiroshi's theory about logging latency

SELECT
    COUNT(*) as orphaned_count,
    avg(latency_ms) as avg_latency
FROM
    hive.feed.orphan_events
WHERE
    exp_id = 'v4.2_multimodal_rollout'
    AND ds >= '2023-10-10'
    AND event_type = 'RANKING_LOG_DELAY';