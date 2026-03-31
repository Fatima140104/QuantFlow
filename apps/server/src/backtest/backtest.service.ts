import { Injectable } from "@nestjs/common";
import { Worker } from "node:worker_threads";
import { resolve } from "node:path";

export interface DummyBacktestRequest {
  symbol: string;
  periods: number;
  initialCapital: number;
}

interface WorkerResponse {
  symbol: string;
  periods: number;
  totalReturn: number;
  winRate: number;
  sharpeRatio: number;
  maxDrawdown: number;
}

@Injectable()
export class BacktestService {
  async runDummyBacktest(payload: Partial<DummyBacktestRequest>): Promise<WorkerResponse> {
    const request: DummyBacktestRequest = {
      symbol: payload.symbol ?? "BTCUSD",
      periods: payload.periods ?? 5_000,
      initialCapital: payload.initialCapital ?? 10_000
    };

    return new Promise<WorkerResponse>((resolvePromise, rejectPromise) => {
      const worker = new Worker(resolve(process.cwd(), "src/backtest/backtest.worker.js"), {
        workerData: request
      });

      worker.once("message", (message: WorkerResponse) => resolvePromise(message));
      worker.once("error", rejectPromise);
      worker.once("exit", (code) => {
        if (code !== 0) {
          rejectPromise(new Error(`Backtest worker stopped with exit code ${code}`));
        }
      });
    });
  }
}
