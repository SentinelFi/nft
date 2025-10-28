// SPDX-License-Identifier: MIT
// Compatible with OpenZeppelin Stellar Soroban Contracts ^0.4.1

use soroban_sdk::{contract, contractimpl, Address, Env, String};
use stellar_access::ownable::{self as ownable, Ownable};
use stellar_macros::{default_impl, only_owner};
use stellar_tokens::non_fungible::{
    burnable::NonFungibleBurnable,
    enumerable::{Enumerable, NonFungibleEnumerable},
    Base, NonFungibleToken,
};

#[contract]
pub struct SentinelNFT;

#[contractimpl]
impl SentinelNFT {
    pub fn __constructor(e: &Env, owner: Address) {
        let uri = String::from_str(e, "www.mytoken.com");
        let name = String::from_str(e, "SentinelNFT");
        let symbol = String::from_str(e, "SNTL");
        Base::set_metadata(e, uri, name, symbol);
        ownable::set_owner(e, &owner);
    }

    #[only_owner]
    pub fn mint(e: &Env, to: Address) {
        Enumerable::sequential_mint(e, &to);
    }
}

#[default_impl]
#[contractimpl]
impl NonFungibleToken for SentinelNFT {
    type ContractType = Enumerable;
}

//
// Extensions
//

#[default_impl]
#[contractimpl]
impl NonFungibleBurnable for SentinelNFT {}

#[default_impl]
#[contractimpl]
impl NonFungibleEnumerable for SentinelNFT {}

//
// Utils
//

#[default_impl]
#[contractimpl]
impl Ownable for SentinelNFT {}
