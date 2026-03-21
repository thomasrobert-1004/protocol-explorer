use criterion::{criterion_group, criterion_main, Criterion};
use execution::ExecutionEngine;
use std::time::Duration;

fn tps_benchmark(c: &mut Criterion) {
    let engine = ExecutionEngine::new();
    let mut accounts = Vec::new();
    let mut txs = Vec::new();
    
    // Generate 1,024 txs for a batch
    for _ in 0..1024 {
        txs.push(vec![0; 256]);
    }

    c.bench_function("execute_batch_1024_txs", |b| {
        b.iter(|| {
            engine.execute_batch(&mut accounts, txs.clone()).unwrap();
        })
    });
}

criterion_group! {
    name = benches;
    config = Criterion::default().measurement_time(Duration::from_secs(10));
    targets = tps_benchmark
}
criterion_main!(benches);
