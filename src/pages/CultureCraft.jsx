import React, { useState, useEffect, useCallback } from 'react';
import DashboardNavbar from '../components/dashboard/DashboardNavbar';
import DashboardSidebar from '../components/dashboard/DashboardSidebar';
import ProfilePhotoModal from '../components/dashboard/ProfilePhotoModal';
import CultureCraftHero from '../components/culturecraft/CultureCraftHero';
import ResourceBar from '../components/culturecraft/ResourceBar';
import CivilizationMap from '../components/culturecraft/CivilizationMap';
import ObjectivesPanel from '../components/culturecraft/ObjectivesPanel';
import CivilizationStatsPanel from '../components/culturecraft/CivilizationStatsPanel';
import BuildingShopTabs from '../components/culturecraft/BuildingShopTabs';
import BuildingModal from '../components/culturecraft/BuildingModal';
import GameGuideModal from '../components/culturecraft/GameGuideModal';
import culturecraftApi from '../services/culturecraftApi';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getStoredUser } from '../services/dashboardApi';
import { Loader2, AlertCircle, RefreshCw, CheckCircle2 } from 'lucide-react';

const CultureCraft = () => {
  const { user: authUser, updateUser, refreshUser } = useAuth();
  const { isHindi } = useLanguage();
  const [user, setUser] = useState(authUser || getStoredUser());
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);

  // Active civilization state
  const [activeCivName, setActiveCivName] = useState('Maurya Empire');
  const [civilization, setCivilization] = useState(null);
  const [buildings, setBuildings] = useState([]);
  const [objectives, setObjectives] = useState([]);
  const [research, setResearch] = useState([]);
  const [policies, setPolicies] = useState([]);

  // Selected building for inspector modal
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  const [guideModalOpen, setGuideModalOpen] = useState(false);

  // Loading & Feedback states
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [claimingId, setClaimingId] = useState(null);
  const [error, setError] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Sync authUser
  useEffect(() => {
    if (authUser) setUser(authUser);
  }, [authUser]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Main data loader for active civilization
  const loadCivilizationData = useCallback(async (civName) => {
    setLoading(true);
    setError(null);
    try {
      const [civRes, bldRes, objRes, resRes, polRes] = await Promise.all([
        culturecraftApi.getCivilization(civName),
        culturecraftApi.getBuildings(civName),
        culturecraftApi.getObjectives(civName),
        culturecraftApi.getResearch(civName),
        culturecraftApi.getPolicies(civName),
      ]);

      if (civRes?.civilization) {
        setCivilization(civRes.civilization);
        setActiveCivName(civRes.civilization.civilizationName);
      }
      if (bldRes?.buildings) setBuildings(bldRes.buildings);
      if (objRes?.objectives) setObjectives(objRes.objectives);
      if (resRes?.research) setResearch(resRes.research);
      if (polRes?.availablePolicies) setPolicies(polRes.availablePolicies);
    } catch (err) {
      console.error('[CultureCraft Data Load Error]:', err);
      setError(err.message || 'Failed to load civilization data. Please check your connection.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCivilizationData(activeCivName);
  }, [loadCivilizationData, activeCivName]);

  // Periodic passive resource polling from server (every 10 seconds)
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await culturecraftApi.getResources(activeCivName);
        if (res?.resources && res?.resourceProduction) {
          setCivilization((prev) => {
            if (!prev) return prev;
            return {
              ...prev,
              resources: res.resources,
              resourceProduction: res.resourceProduction,
            };
          });
        }
      } catch {
        // silent background poll error
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [activeCivName]);

  // Handlers
  const handleSelectCiv = async (civName) => {
    if (civName === activeCivName || actionLoading) return;
    setActionLoading(true);
    try {
      const res = await culturecraftApi.selectCivilization(civName);
      if (res?.civilization) {
        setActiveCivName(civName);
        showToast(`Embodied the sovereign destiny of ${civName}!`);
        await loadCivilizationData(civName);
      }
    } catch (err) {
      showToast(err.message || 'Failed to switch civilization');
    } finally {
      setActionLoading(false);
    }
  };

  const handleAdvanceTimeline = () => {
    showToast('The sands of time advance! Imperial prosperity deepens.');
  };

  // Building construction handler
  const handleBuildBuilding = async (buildingType) => {
    setActionLoading(true);
    try {
      const res = await culturecraftApi.buildBuilding({
        buildingType,
        name: activeCivName,
      });

      if (res?.success) {
        showToast(res.message || 'Structure constructed successfully!');
        if (res.building) {
          setBuildings((prev) => [...prev, res.building]);
        }
        if (res.resources && res.statistics) {
          setCivilization((prev) => ({
            ...(prev || {}),
            resources: res.resources,
            resourceProduction: res.resourceProduction,
            statistics: res.statistics,
          }));
        }
        // Refresh objectives
        const objRes = await culturecraftApi.getObjectives(activeCivName);
        if (objRes?.objectives) setObjectives(objRes.objectives);
      }
    } catch (err) {
      showToast(err.message || 'Failed to construct building');
    } finally {
      setActionLoading(false);
    }
  };

  // Building upgrade handler
  const handleUpgradeBuilding = async (buildingId) => {
    setActionLoading(true);
    try {
      const res = await culturecraftApi.upgradeBuilding({
        buildingId,
        name: activeCivName,
      });

      if (res?.success) {
        showToast(res.message || 'Building upgraded successfully!');
        setBuildings((prev) =>
          prev.map((b) => (b._id === buildingId ? res.building : b))
        );
        setSelectedBuilding(res.building);
        if (res.resources && res.statistics) {
          setCivilization((prev) => ({
            ...(prev || {}),
            resources: res.resources,
            resourceProduction: res.resourceProduction,
            statistics: res.statistics,
          }));
        }
        // Refresh objectives
        const objRes = await culturecraftApi.getObjectives(activeCivName);
        if (objRes?.objectives) setObjectives(objRes.objectives);
      }
    } catch (err) {
      showToast(err.message || 'Failed to upgrade building');
    } finally {
      setActionLoading(false);
    }
  };

  // Claim objective reward handler
  const handleClaimObjective = async (objectiveId) => {
    setClaimingId(objectiveId);
    try {
      const res = await culturecraftApi.claimObjective({
        objectiveId,
        name: activeCivName,
      });

      if (res?.success) {
        showToast(res.message || 'Objective reward claimed!');
        setObjectives((prev) =>
          prev.map((o) => (o._id === objectiveId ? { ...o, claimed: true } : o))
        );
        if (res.resources) {
          setCivilization((prev) => ({
            ...(prev || {}),
            resources: res.resources,
          }));
        }
        if (refreshUser) await refreshUser();
      }
    } catch (err) {
      showToast(err.message || 'Failed to claim reward');
    } finally {
      setClaimingId(null);
    }
  };

  // Research handler
  const handleStartResearch = async (researchId) => {
    setActionLoading(true);
    try {
      const res = await culturecraftApi.startResearch({
        researchId,
        name: activeCivName,
      });

      if (res?.success) {
        showToast(res.message || 'Research mastered!');
        setResearch((prev) =>
          prev.map((r) => (r._id === researchId ? res.project : r))
        );
        if (res.resources && res.statistics) {
          setCivilization((prev) => ({
            ...(prev || {}),
            resources: res.resources,
            resourceProduction: res.resourceProduction,
            statistics: res.statistics,
          }));
        }
      }
    } catch (err) {
      showToast(err.message || 'Failed to master research');
    } finally {
      setActionLoading(false);
    }
  };

  // Trade handler
  const handleExecuteTrade = async (tradePayload) => {
    setActionLoading(true);
    try {
      const res = await culturecraftApi.executeTrade({
        ...tradePayload,
        name: activeCivName,
      });

      if (res?.success) {
        showToast(res.message || 'Barter trade completed!');
        if (res.resources) {
          setCivilization((prev) => ({
            ...(prev || {}),
            resources: res.resources,
            tradeRoutesCount: res.tradeRoutesCount || prev.tradeRoutesCount,
          }));
        }
        // Refresh objectives
        const objRes = await culturecraftApi.getObjectives(activeCivName);
        if (objRes?.objectives) setObjectives(objRes.objectives);
      }
    } catch (err) {
      showToast(err.message || 'Trade barter failed');
    } finally {
      setActionLoading(false);
    }
  };

  // Policy toggle handler
  const handleTogglePolicy = async (policyName) => {
    setActionLoading(true);
    try {
      const res = await culturecraftApi.selectPolicy({
        policyName,
        action: 'toggle',
        name: activeCivName,
      });

      if (res?.success) {
        showToast(res.message || 'Imperial edicts updated!');
        setCivilization((prev) => ({
          ...(prev || {}),
          selectedPolicies: res.selectedPolicies,
        }));
      }
    } catch (err) {
      showToast(err.message || 'Failed to update policy');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050D18] text-white flex flex-col font-sans select-none">
      {/* Top Navbar reusing global DashboardNavbar */}
      <DashboardNavbar
        user={user}
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        onEditPhoto={() => setPhotoModalOpen(true)}
      />

      {/* Main Body */}
      <div className="flex flex-1 relative">
        {/* Left Sidebar reusing global DashboardSidebar */}
        <DashboardSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main Content Area */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
          {/* Toast Notification */}
          {toastMessage && (
            <div className="fixed top-20 right-4 z-50 p-4 rounded-2xl bg-[#071829] border border-[#F5B942] text-white shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top duration-300">
              <CheckCircle2 className="w-5 h-5 text-[#F5B942] shrink-0" />
              <p className="text-sm font-semibold">{toastMessage}</p>
            </div>
          )}

          {/* Loading View */}
          {loading ? (
            <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
              <Loader2 className="w-10 h-10 text-[#F5B942] animate-spin" />
              <p className="text-gray-300 text-sm font-semibold tracking-wide">
                {isHindi
                  ? 'प्राचीन दुर्ग, अन्नागार एवं सिंचाई नहरों का निर्माण किया जा रहा है...'
                  : 'Constructing ancient citadels, granaries, and irrigation canals...'}
              </p>
            </div>
          ) : error ? (
            <div className="p-8 rounded-3xl bg-red-950/30 border border-red-500/30 text-center space-y-4">
              <AlertCircle className="w-12 h-12 text-red-400 mx-auto" />
              <h2 className="text-xl font-bold text-white">
                {isHindi ? 'कनेक्शन त्रुटि' : 'Connection Error'}
              </h2>
              <p className="text-gray-300 text-sm max-w-md mx-auto">{error}</p>
              <button
                type="button"
                onClick={() => loadCivilizationData(activeCivName)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] font-bold text-sm shadow hover:scale-105 transition-all"
              >
                <RefreshCw className="w-4 h-4" />
                <span>{isHindi ? 'पुनः प्रयास करें' : 'Retry Loading'}</span>
              </button>
            </div>
          ) : (
            <>
              {/* 1. Hero Section & Civ Selection */}
              <CultureCraftHero
                activeCiv={activeCivName}
                onSelectCiv={handleSelectCiv}
                currentYear={civilization?.currentYear}
                onOpenGuide={() => setGuideModalOpen(true)}
                onAdvanceTimeline={handleAdvanceTimeline}
              />

              {/* 2. Resource Management Bar (6 Cards) */}
              <ResourceBar
                resources={civilization?.resources}
                production={civilization?.resourceProduction}
              />

              {/* 3. Main Workspace Grid: Map & Shop on Left/Center, Stats & Objectives on Right */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                {/* Left/Center Section (~67% width: 8 of 12 columns) */}
                <div className="lg:col-span-8 space-y-6 sm:space-y-8">
                  {/* Interactive Civilization Map */}
                  <CivilizationMap
                    buildings={buildings}
                    civilizationName={activeCivName}
                    selectedBuildingId={selectedBuilding?._id}
                    onSelectBuilding={(bld) => setSelectedBuilding(bld)}
                  />

                  {/* 5 Bottom Tabs: Build, Resources, Research, Trade, Policies */}
                  <BuildingShopTabs
                    resources={civilization?.resources}
                    production={civilization?.resourceProduction}
                    research={research}
                    policies={policies}
                    selectedPolicies={civilization?.selectedPolicies}
                    onBuildBuilding={handleBuildBuilding}
                    onStartResearch={handleStartResearch}
                    onExecuteTrade={handleExecuteTrade}
                    onTogglePolicy={handleTogglePolicy}
                    actionLoading={actionLoading}
                  />
                </div>

                {/* Right Section (~33% width: 4 of 12 columns) */}
                <div className="lg:col-span-4 space-y-6">
                  {/* Current Objectives Panel */}
                  <ObjectivesPanel
                    objectives={objectives}
                    onClaimReward={handleClaimObjective}
                    claimingId={claimingId}
                  />

                  {/* Civilization Statistics Panel */}
                  <CivilizationStatsPanel
                    statistics={civilization?.statistics}
                  />
                </div>
              </div>
            </>
          )}
        </main>
      </div>

      {/* Building Details / Upgrade Modal */}
      <BuildingModal
        isOpen={Boolean(selectedBuilding)}
        building={selectedBuilding}
        resources={civilization?.resources}
        onClose={() => setSelectedBuilding(null)}
        onUpgrade={handleUpgradeBuilding}
        isUpgrading={actionLoading}
      />

      {/* Game Guide Modal */}
      <GameGuideModal
        isOpen={guideModalOpen}
        onClose={() => setGuideModalOpen(false)}
      />

      {/* Profile Photo Modal */}
      <ProfilePhotoModal
        isOpen={photoModalOpen}
        onClose={() => setPhotoModalOpen(false)}
        currentImage={user?.profileImage}
        onPhotoUpdated={(updatedUser) => {
          updateUser(updatedUser);
          setUser(updatedUser);
          showToast('Profile photo updated successfully!');
        }}
      />
    </div>
  );
};

export default CultureCraft;
