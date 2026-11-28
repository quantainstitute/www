---
title: "QuantaKV: Sub-Millisecond Disaggregated State Management for Streaming Dataflow"
authors: "E. Vance, M. K. Chen, R. Subramanian, A. Lindqvist"
date: 2026-04-15
venue: "SIGMOD 2026"
area: "Data Systems"
arxiv_id: "2604.08912"
pdf_url: "#"
code_url: "https://github.com/quantainstitute/quantakv"
abstract: >-
  Modern stateful stream processors suffer from tail-latency spikes during state checkpointing and dynamic rescaling. We present QuantaKV, a disaggregated key-value storage engine built on log-structured merge trees with deterministic epoch-based snapshots and RDMA-accelerated state migration. Across production workloads, QuantaKV reduces p99 checkpoint latency by 4.8x while maintaining strict serializability.
bibtex: |
  @inproceedings{vance2026quantakv,
    title={QuantaKV: Sub-Millisecond Disaggregated State Management for Streaming Dataflow},
    author={Vance, Elena and Chen, Ming-Kai and Subramanian, Ravi and Lindqvist, Astrid},
    booktitle={Proceedings of the 2026 ACM SIGMOD International Conference on Management of Data},
    year={2026}
  }
---

## Key Contributions

* **Epoch-Aligned Log Structured Storage:** Decouples foreground write paths from asynchronous remote compaction without global read locks.
* **Zero-Copy State Migration:** Uses memory-mapped segment descriptors to transfer partition ownership across worker nodes in under 800 microseconds.
* **Formal Verification:** Core consensus and recovery invariants are verified using TLA+ model checking.

## Experimental Highlights

Evaluated on a 64-node NVMe-oF cluster running continuous window aggregations at 12M events/sec, QuantaKV sustained 99.9th percentile latencies below $1.4\text{ ms}$ during live scale-out events.
