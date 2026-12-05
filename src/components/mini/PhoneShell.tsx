import { Battery, Signal, Sparkles, Wifi } from "lucide-react";
import { useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { AiChatSheet } from "@/components/mini/AiChatSheet";
import { BottomTabBar } from "@/components/mini/BottomTabBar";
import { Button } from "@/components/ui/button";
import { usePrototype, type ScreenRoute } from "@/context/prototype-context";
import { SplashWordmark } from "@/components/mini/BrandLogo";
import { ShareSheet, ToastBanner } from "@/components/mini/SharedUI";
import { HomeScreen, HospitalDetailScreen, HospitalListScreen, ProjectDetailScreen } from "@/components/screens/HomeScreen";
import { MedicalZoneDetailScreen, EditorialHospitalDetailScreen } from "@/components/screens/EditorialDetailScreens";
import { MedicalResourceDetailScreen } from "@/components/screens/MedicalResourceDetailScreen";
import { PortalHomeScreen } from "@/components/screens/PortalHomeScreen";
import { CompanionDetailScreen, CompanionGlobalSheets, CompanionHomeScreen } from "@/components/screens/CompanionScreen";
import { ConfirmOrderScreen, PaymentFlowScreen } from "@/components/screens/CheckoutScreen";
import { OrderDetailScreen, OrderListScreen, RefundProgressScreen, ReviewScreen } from "@/components/screens/OrderScreens";
import { AiLibraryScreen, CompareFileSelectionScreen, CompareResultScreen } from "@/components/screens/AiScreens";
import { CompareHistoryScreen } from "@/components/screens/CompareHistoryScreen";
import { MedicationScreen, RecordsHomeScreen, ReportDetailScreen, UploadReportSheet } from "@/components/screens/RecordsScreens";
import {
  AgreementScreen,
  CommissionsScreen,
  ContactAndPosterSheets,
  EventDetailScreen,
  EventListScreen,
  EventRegisterScreen,
  InvitationsScreen,
  MyRegistrationsScreen,
  ProfileEditScreen,
  ProfileScreen,
} from "@/components/screens/ProfileEventScreens";

function LaunchLoginOverlay() {
  const { showLaunchLogin, dismissLaunchLogin } = usePrototype();

  if (!showLaunchLogin) return null;

  return (
    <button
      type="button"
      aria-label="启动页，轻触屏幕进入"
      onClick={dismissLaunchLogin}
      className="bg-splash-life absolute inset-0 z-50 flex w-full cursor-pointer flex-col overflow-hidden text-white motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300"
    >
      <span className="flex flex-1 items-center justify-center px-8 pb-12">
        <SplashWordmark />
      </span>
      <span className="splash-enter pb-10 text-center text-[11px] tracking-[0.28em] text-white/90">
        轻触进入
      </span>
    </button>
  );
}

function renderScreen(route: ScreenRoute) {
  switch (route.name) {
    case "medicalZoneDetail":
      return <MedicalZoneDetailScreen topicId={route.topicId} />;
    case "medicalResourceDetail":
      return <MedicalResourceDetailScreen resourceId={route.resourceId} />;
    case "lechengHospitalDetail":
      return <EditorialHospitalDetailScreen hospitalId={route.hospitalId} />;
    case "projectDetail":
      return <ProjectDetailScreen projectId={route.projectId} />;
    case "hospitalList":
      return <HospitalListScreen />;
    case "hospitalDetail":
      return <HospitalDetailScreen hospitalId={route.hospitalId} />;
    case "companionDetail":
      return <CompanionDetailScreen companionId={route.companionId} />;
    case "confirmOrder":
      return (
        <ConfirmOrderScreen
          companionId={route.companionId}
          serviceId={route.serviceId}
          {...(route.hospitalId ? { hospitalId: route.hospitalId } : {})}
        />
      );
    case "payment":
      return <PaymentFlowScreen orderId={route.orderId} amount={route.amount} />;
    case "orderList":
      return <OrderListScreen {...(route.initialTab ? { initialTab: route.initialTab } : {})} />;
    case "orderDetail":
      return <OrderDetailScreen orderId={route.orderId} />;
    case "refundProgress":
      return <RefundProgressScreen orderId={route.orderId} />;
    case "review":
      return <ReviewScreen orderId={route.orderId} />;
    case "aiAssistant":
      return <AiLibraryScreen />;
    case "aiCompareHistory":
      return <CompareHistoryScreen />;
    case "compareSelection":
      return (
        <CompareFileSelectionScreen
          initialReportId={route.initialReportId}
          initialReportIds={route.initialReportIds}
        />
      );
    case "compareResult":
      return <CompareResultScreen reportIds={route.reportIds} />;
    case "reportDetail":
      return <ReportDetailScreen reportId={route.reportId} />;
    case "medications":
      return <MedicationScreen openNew={route.openNew ?? false} />;
    case "profile":
      return <ProfileScreen />;
    case "profileEdit":
      return <ProfileEditScreen />;
    case "agreement":
      return <AgreementScreen kind={route.kind} />;
    case "eventList":
      return <EventListScreen />;
    case "eventDetail":
      return <EventDetailScreen eventId={route.eventId} />;
    case "eventRegister":
      return <EventRegisterScreen eventId={route.eventId} />;
    case "myRegistrations":
      return <MyRegistrationsScreen />;
    case "invitations":
      return <InvitationsScreen />;
    case "commissions":
      return <CommissionsScreen />;
  }
}

export function PhoneShell() {
  const { rootTab, homeView, activeTab, stack, showLaunchLogin, uploadReportOpen } = usePrototype();
  const [aiOpen, setAiOpen] = useState(false);
  const [viewport, setViewport] = useState<HTMLDivElement | null>(null);
  const currentScreen = stack.length > 0 ? stack[stack.length - 1] : null;
  const isPortal = !currentScreen && rootTab === "home" && homeView === "portal";
  const showTabBar =
    (!currentScreen || (stack.length === 1 && currentScreen.name === "eventList")) && !showLaunchLogin;
  const isLecheng = !currentScreen && rootTab === "home" && homeView === "channels" && activeTab === "home";
  const isAiScreen =
    currentScreen?.name === "aiAssistant" ||
    currentScreen?.name === "aiCompareHistory" ||
    currentScreen?.name === "compareSelection" ||
    currentScreen?.name === "compareResult" ||
    (!currentScreen && rootTab === "home" && homeView === "channels" && activeTab === "ai");
  const isCompanionDetail = currentScreen?.name === "companionDetail";
  const isMedicalResourceDetail = currentScreen?.name === "medicalResourceDetail";
  const isTrustWorkflowScreen = ["medicalResourceDetail", "reportDetail", "compareSelection", "compareResult", "profileEdit", "eventList", "eventDetail", "eventRegister", "myRegistrations"].includes(currentScreen?.name ?? "");
  const isServiceFlowScreen =
    currentScreen?.name === "confirmOrder" ||
    currentScreen?.name === "payment" ||
    currentScreen?.name === "orderList" ||
    currentScreen?.name === "orderDetail" ||
    currentScreen?.name === "refundProgress" ||
    currentScreen?.name === "review";
  const showAiFab = !showLaunchLogin && !uploadReportOpen && !isAiScreen && !isPortal && !isCompanionDetail && !isTrustWorkflowScreen && !isServiceFlowScreen;

  return (
    <div className="flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-background sm:bg-muted/80 sm:p-4">
      <div className="phone-demo relative flex h-[100dvh] w-full shrink-0 flex-col overflow-hidden bg-background sm:h-[812px] sm:w-[375px] sm:rounded-[44px] sm:border-[8px] sm:border-ink sm:shadow-2xl">
        {/* Main Viewport */}
        <div ref={setViewport} className="relative flex-1 overflow-hidden">
          {/* iOS Status Bar：悬浮覆盖，顶部由页面自身内容填充 */}
          {!isLecheng && <div className={`pointer-events-none absolute inset-x-0 top-0 z-40 flex h-11 items-center justify-between px-5 pt-1 text-xs font-semibold ${isMedicalResourceDetail ? "text-white" : "text-ink"}`}>
            <span className="font-num text-[13px]">9:41</span>
            <div className="hidden h-5 w-24 rounded-full bg-ink sm:block" />
            <div className="flex items-center gap-1.5">
              <Signal className="h-3.5 w-3.5" />
              <Wifi className="h-3.5 w-3.5" />
              <Battery className="h-4 w-4" />
            </div>
          </div>}
          {currentScreen ? (
            <div className="h-full w-full animate-in fade-in duration-150">{renderScreen(currentScreen)}</div>
          ) : rootTab === "mine" ? (
            <div className="h-full w-full">
              <ProfileScreen isRootTab />
            </div>
          ) : homeView === "portal" ? (
            <div className="h-full w-full">
              <PortalHomeScreen />
            </div>
          ) : (
            <div className="flex h-full flex-col">
              <div className="flex-1 overflow-y-auto no-scrollbar">
                {activeTab === "home" && <HomeScreen />}
                {activeTab === "companion" && <CompanionHomeScreen />}
                {activeTab === "ai" && <AiLibraryScreen />}
                {activeTab === "records" && <RecordsHomeScreen />}
              </div>
            </div>
          )}

          {/* Floating AI Assistant Entry */}
          {showAiFab && (
            <MotionConfig reducedMotion="user">
              <motion.div
                className={`absolute right-3 z-30 ${currentScreen ? "bottom-20" : "bottom-8"}`}
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.94 }}
              >
              <Button
                aria-label="打开AI小助手"
                onClick={() => setAiOpen(true)}
                className="shadow-fab h-10 gap-1.5 rounded-full border border-card/80 bg-primary px-3 text-primary-foreground"
              >
                <Sparkles className="h-4 w-4" />
                <span className="text-[12px] font-semibold tracking-tight">AI 助手</span>
              </Button>
              </motion.div>
            </MotionConfig>
          )}
          {!isCompanionDetail && <AiChatSheet open={aiOpen} onOpenChange={setAiOpen} container={viewport} />}
        </div>

        {showTabBar && (
          <BottomTabBar />
        )}

        {/* iOS Home Indicator */}
        <div className={`flex h-4 shrink-0 items-center justify-center ${showTabBar ? "bg-white" : "bg-card"}`}>
          <span className="h-1 w-28 rounded-full bg-ink/20" />
        </div>

        {/* Global Overlays */}
        <ToastBanner />
        <ShareSheet />
        {!isCompanionDetail && <CompanionGlobalSheets />}
        <UploadReportSheet />
        <ContactAndPosterSheets />
        <LaunchLoginOverlay />
      </div>
    </div>
  );
}
