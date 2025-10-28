#![cfg(test)]

extern crate std;

use soroban_sdk::{ testutils::Address as _, Address, Env, String };

use crate::contract::{ SentinelNFT, SentinelNFTClient };

#[test]
fn initial_state() {
    let env = Env::default();

    let contract_addr = env.register(SentinelNFT, (Address::generate(&env),));
    let client = SentinelNFTClient::new(&env, &contract_addr);

    assert_eq!(client.name(), String::from_str(&env, "SentinelNFT"));
}

// Add more tests bellow
