export * from "../generated/client";

export interface CandleDto {
  symbol: string;
  resolution: string;
  timestamp: Date;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface TradeDto {
  strategy: string;
  symbol: string;
  side: "LONG" | "SHORT";
  openedAt: Date;
  closedAt?: Date;
  entryPrice: number;
  exitPrice?: number;
  quantity: number;
  realizedPnl?: number;
}
