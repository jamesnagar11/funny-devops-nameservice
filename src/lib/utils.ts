import { Keypair, PublicKey } from "@solana/web3.js";
import bs58 from 'bs58';

export class UserKeyPair {
    private pubkey: PublicKey;
    private secretkey: Uint8Array;

    constructor(pubkey: PublicKey, secretkey: Uint8Array) {
        this.pubkey = pubkey;
        this.secretkey = secretkey;
    }

    getPublicKey(): string {
        return this.pubkey.toBase58();
    }
    getSecretKey(): string {
        return bs58.encode(this.secretkey);
    }
}

export const map = new Map();


export const getKeyPairs = (): UserKeyPair => {
    const keypair = Keypair.generate();    
    const obj: UserKeyPair = new UserKeyPair(keypair.publicKey, keypair.secretKey);
    return obj;
}