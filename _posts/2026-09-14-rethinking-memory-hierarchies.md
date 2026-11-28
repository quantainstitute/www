---
title: "Rethinking Memory Hierarchies for High-Throughput AI Inference"
date: 2026-09-14
author: "David Okafor"
category: "Systems & Computation"
---

Modern compute accelerators have outpaced memory bandwidth growth by more than an order of magnitude over the past decade. When serving large structured models or running real-time physical simulations, arithmetic intensity—not FLOPs—dictates end-to-end throughput.

### The Bandwidth Wall in Practice

Consider a standard matrix-vector product $y = Wx$ where $W \in \mathbb{R}^{m \times n}$ is stored in 16-bit floating point. Each parameter requires 2 bytes of memory transfer for only 2 floating-point operations, yielding an arithmetic intensity of $1\text{ FLOP/byte}$. On hardware capable of $300\text{ TFLOP/s}$ and $2\text{ TB/s}$ of HBM bandwidth, the kernel runs at less than 1% of peak compute utilization.

### Co-Designing Formats and Kernels

At QuantaInstitute, our recent work focuses on fusing quantization de-packing, block-sparse indexing, and cache-resident tiling directly into compiler intermediate representations. By keeping intermediate activations strictly inside SRAM registers across fused operator boundaries, we eliminate redundant round-trips to global memory.

Explore our open-source compiler passes in the [Publications](/publications/) section.
