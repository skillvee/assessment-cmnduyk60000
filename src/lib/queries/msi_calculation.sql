-- Standard MSI Calculation Query
-- TODO: See Issue #1 - We suspect under-reporting due to latency.
-- Marco: I started adding a UNION for orphan_events but got pulled to the ads project.

SELECT
    exp_id,
    SUM(is_meaningful_interaction) AS total_msi,
    COUNT(DISTINCT session_id) AS total_sessions,
    SUM(is_meaningful_interaction) / CAST(COUNT(DISTINCT session_id) AS DOUBLE) AS msi_per_session
FROM
    hive.feed.joined_ranker_actions
WHERE
    exp_id = 'v4.2_multimodal_rollout'
    AND ds = '2023-10-15'
-- TODO: Join with hive.feed.orphan_events to capture late-arriving MSI
GROUP BY
    exp_id;