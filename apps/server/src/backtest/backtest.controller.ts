import { Body, Controller, Get, Post } from "@nestjs/common";
import { BacktestService, type DummyBacktestRequest } from "./backtest.service";

@Controller("backtest")
export class BacktestController {
  constructor(private readonly backtestService: BacktestService) {}

  @Get("health")
  getHealth() {
    return {
      status: "ok",
      workerThreads: true
    };
  }

  @Post("run")
  runBacktest(@Body() body: Partial<DummyBacktestRequest>) {
    return this.backtestService.runDummyBacktest(body);
  }
}
