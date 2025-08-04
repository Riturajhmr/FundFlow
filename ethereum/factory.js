import web3 from "./web3";
import CampaignFactory from "./build/undefinedCampaignFactory.json";

const instance = new web3.eth.Contract(
  JSON.parse(CampaignFactory.interface),
  "0x59BC38D079548fa9C6F0E4C0Df04705d4E0BeF1F"
);

export default instance;
