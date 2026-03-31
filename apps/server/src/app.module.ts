import { Module } from "@nestjs/common";
import { BacktestModule } from "./backtest/backtest.module";

@Module({
  imports: [BacktestModule]
})
export class AppModule {}
