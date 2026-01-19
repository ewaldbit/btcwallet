//importando as dependencias necessárias
const bip39 = require('bip39');
const bip32 = require('bip32');
const bitcoin = require('bitcoinjs-lib');

//definir a rede
const network = bitcoin.networks.testnet; 

//derivação de carteira HD
const path = "m/49'/1'/0'/0"; // Padrão BIP44 para Testnet

//criando o mnemonic e a seed (palavra-passe)
let mnemonic = bip39.generateMnemonic(); // variável para armazenar a frase mnemônica
const seed = bip39.mnemonicToSeedSync(mnemonic); //gerar a seed a partir da frase mnemônica

//criar a raiz da carteira HD
const root = bip32.fromSeed(seed, network); 

//criando uma conta - par de pvt/pub keys
let account = root.derivePath(path); // derivar a conta usando o caminho definido
let node = account.derive(0).derive(0); // derivar a primeira chave externa

//gerar o endereço P2WPKH
let btcAddress = bitcoin.payments.p2pkh({
    pubkey: node.publicKey,
    network: network,
}).address

//exibir os detalhes da carteira
console.log("=====================================");
console.log("Detalhes da Carteira BTC Testnet:");
console.log("Carteira criada com sucesso!");
console.log("Endereço BTC Testnet:", btcAddress);
console.log("Chave Privada (WIF):", account.toWIF());
console.log("Seed:", mnemonic);

