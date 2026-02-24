import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import MyProfile from "./pages/MyProfile";
import KYC from "./pages/KYC";
import CreateIDCard from "./pages/CreateIDCard";
import BuiltupTree from "./pages/BuiltupTree";
import ReferralBranch from "./pages/ReferralBranch";
import ReferralPromoters from "./pages/ReferralPromoters";
import RightLeftDownline from "./pages/RightLeftDownline";
import MatchingStatus from "./pages/MatchingStatus";
import RepurchaseStatus from "./pages/RepurchaseStatus";
import ConsistencyStatus from "./pages/ConsistencyStatus";
import DiwaliCelebration from "./pages/DiwaliCelebration";
import PurchaseBalanceRequest from "./pages/PurchaseBalanceRequest";
import PurchaseBalanceHistory from "./pages/PurchaseBalanceHistory";
import RankWithRewardStatus from "./pages/RankWithRewardStatus";
import DiwaliCelebrationBonus from "./pages/DiwaliCelebrationBonus";
import FamilySaverBonus from "./pages/FamilySaverBonus";
import RepurchaseBonus from "./pages/RepurchaseBonus";
import RoyaltyClubBonus from "./pages/RoyaltyClubBonus";
import BranchTurnoverBonus from "./pages/BranchTurnoverBonus";
import BusinessMonitoringBonus from "./pages/BusinessMonitoringBonus";
import LeadershipRankBonus from "./pages/LeadershipRankBonus";
import EarningHistory from "./pages/EarningHistory";
import EarningBalanceWithdrawal from "./pages/EarningBalanceWithdrawal";
import Inbox from "./pages/Inbox";
import Outbox from "./pages/Outbox";
import Compose from "./pages/Compose";
import IncomeSummary from "./pages/IncomeSummary";
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/profile" element={<MyProfile />} />
      <Route path="/kyc" element={<KYC />} />
      <Route path="/create-id-card" element={<CreateIDCard />} />
      <Route path="/Builtup-Tree" element={<BuiltupTree />} />
      <Route path="/Referral-Branch" element={<ReferralBranch />} />
      <Route path="/Referral-Promoters" element={<ReferralPromoters />} />
      <Route path="/left-right-downline" element={<RightLeftDownline />} />
      <Route path="/matching-status" element={<MatchingStatus />} />
      <Route path="/consistency-status" element={<ConsistencyStatus />} />
      <Route path="/diwali-celebration" element={<DiwaliCelebration />} />
      <Route path="/Request" element={<PurchaseBalanceRequest />} />
      <Route path="/History" element={<PurchaseBalanceHistory />} />
      <Route path="/repurchase-status" element={<RepurchaseStatus />} />
      <Route path="/Rank-With-Reward-Status" element={<RankWithRewardStatus />} />
      <Route path="/Earning-Diwali-Celebration" element={<DiwaliCelebrationBonus />} />
      <Route path="/Earning-Family-Saver" element={<FamilySaverBonus />} />
      <Route path="/Earning-Repurchase" element={<RepurchaseBonus />} />
      <Route path="/Earning-Royalty-Club" element={<RoyaltyClubBonus />} />
      <Route path="/Earning-Branch-Turnover" element={<BranchTurnoverBonus />} />
      <Route path="/Earning-Business-Monitoring" element={<BusinessMonitoringBonus />} />
      <Route path="/Earning-Leadership-Rank" element={<LeadershipRankBonus />} />
      <Route path="/History" element={<EarningHistory />} />
      <Route path="/Withdrawl-Report" element={<EarningBalanceWithdrawal />} />
      <Route path="/Inbox" element={<Inbox />} />
      <Route path="/Outbox" element={<Outbox />} />
      <Route path="/Compose" element={<Compose />} />
      <Route path="/Income-Summary" element={<IncomeSummary />} />
      <Route path="/Downloads" element={<div className="p-6 text-center"><h1 className="text-3xl font-bold text-[#B0422E]">Downloads</h1><p className="mt-4 text-gray-600">This is the Downloads page.</p></div>} />

      {/* Optional: Redirect unknown routes to Dashboard */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
