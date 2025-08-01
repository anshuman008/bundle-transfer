import { Connection, Keypair } from "@solana/web3.js";
import { distributeSol } from "./helpers/distributeSol";
import bs58 from "bs58";
import dotenv from "dotenv";
dotenv.config();



const connection = new Connection(process.env.RPC_URL!, "confirmed");


(async() => {

   const payer = Keypair.fromSecretKey(bs58.decode(process.env.MAIN_WALLET!));
   const res = await distributeSol(connection,payer,10);

   console.log("here is teh sign--",res);
})();