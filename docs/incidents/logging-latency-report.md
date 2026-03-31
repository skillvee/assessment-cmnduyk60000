# Incident Report: Multi-modal Latency Spikes

**Date**: 2023-10-12
**Status**: Monitoring
**Severity**: SEV-2

**Summary**: 
Since the rollout of the multi-modal ranker (v4.2), we have observed a regression in ranking log delivery. The p99 latency for feature fetching increased from 45ms to 155ms.

**Impact**:
Approximately 4-6% of ranking events are arriving at the join layer outside of the 4-hour aggregation window. This likely results in an under-reporting of interaction metrics (MSI) in the primary dashboards.