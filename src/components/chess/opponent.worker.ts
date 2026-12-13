import { pickMove } from "./engine";

self.onmessage = (event: MessageEvent<{fen:string;depth:number;history:{from:string;to:string}[]}>) => {
  const {fen,depth,history}=event.data;
  const move=pickMove(fen,depth,history);
  self.postMessage(move ? {from:move.from,to:move.to,promotion:move.promotion} : null);
};
