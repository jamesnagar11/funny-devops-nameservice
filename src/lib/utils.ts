import { Keypair, PublicKey } from "@solana/web3.js";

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
        return this.secretkey.toBase64();
    }
}

export const map = new Map();


export const getKeyPairs = (): UserKeyPair => {
    const keypair = Keypair.generate();
    // console.log(keypair.publicKey.toBase58(), keypair.secretKey.toBase64());
    
    const obj: UserKeyPair = new UserKeyPair(keypair.publicKey, keypair.secretKey);
    return obj;
}