import { Web3 } from 'web3'

let web3;
//type of syntax is used to check whether the variable is defined or not.
 
if (typeof window !== "undefined" && typeof window.ethereum !== "undefined") {
  // We are in the browser and metamask is running.
  window.ethereum.request({ method: "eth_requestAccounts" });
  web3 = new Web3(window.ethereum);
} else {
  // We are on the server *OR* the user is not running metamask
  const provider = new Web3.providers.HttpProvider(
    "https://sepolia.infura.io/v3/5bb7cadb8042422aa7050b9fd0721582"
  );
  web3 = new Web3(provider);
}
  
export default web3;