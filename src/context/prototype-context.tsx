import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import { isValidLocation } from "@/data/regions";
import { upsertFamilyMember, type FamilyMember } from "@/lib/family-members";
import {
  COMPANIONS,
  HOSPITALS,
  INITIAL_COMPARE_RECORDS,
  INITIAL_MEDICATIONS,
  INITIAL_ORDERS,
  INITIAL_REGISTRATIONS,
  INITIAL_REPORTS,
  SERVICE_PACKAGES,
  type CompareRecord,
  type Companion,
  type MedicalReport,
  type MedicationRecord,
  type OrderItem,
  type RegistrationRecord,
  type RootTabKey,
  type TabKey,
} from "@/data/mock";

export type ScreenRoute =
  | { name: "medicalZoneDetail"; topicId: string }
  | { name: "medicalResourceDetail"; resourceId: "medicines" | "technology" }
  | { name: "lechengHospitalDetail"; hospitalId: string }
  | { name: "projectDetail"; projectId: string }
  | { name: "hospitalList" }
  | { name: "hospitalDetail"; hospitalId: string }
  | { name: "companionDetail"; companionId: string }
  | { name: "confirmOrder"; companionId: string; serviceId: string; hospitalId?: string }
  | { name: "payment"; orderId: string; amount: number }
  | { name: "orderList"; initialTab?: string }
  | { name: "orderDetail"; orderId: string }
  | { name: "refundProgress"; orderId: string }
  | { name: "review"; orderId: string }
  | { name: "aiAssistant" }
  | { name: "aiCompareHistory" }
  | { name: "compareSelection"; initialReportId?: string; initialReportIds?: string[] }
  | { name: "compareResult"; reportIds: string[] }
  | { name: "reportDetail"; reportId: string }
  | { name: "medications"; openNew?: boolean }
  | { name: "profile" }
  | { name: "profileEdit" }
  | { name: "agreement"; kind: "user" | "privacy" }
  | { name: "eventList" }
  | { name: "eventDetail"; eventId: string }
  | { name: "eventRegister"; eventId: string }
  | { name: "myRegistrations" }
  | { name: "invitations" }
  | { name: "commissions" };

export type ToastMessage = { id: number; text: string; kind: "success" | "error" | "info" };

export interface UserProfile {
  nickname: string;
  phone: string;
  phoneMasked: string;
  age: number;
  gender: string;
}

interface PrototypeContextValue {
  rootTab: RootTabKey;
  switchRootTab: (tab: RootTabKey) => void;
  homeView: "portal" | "channels";
  openPortalHome: () => void;
  activeTab: TabKey;
  stack: ScreenRoute[];
  switchTab: (tab: TabKey) => void;
  push: (screen: ScreenRoute) => void;
  pop: () => void;
  resetToTab: (tab: TabKey) => void;
  isLoggedIn: boolean;
  showLaunchLogin: boolean;
  dismissLaunchLogin: () => void;
  openLaunchSplash: () => void;
  logoBg: string;
  setLogoBg: (bg: string) => void;
  loginWithWechat: () => void;
  requireAuth: (action: () => void) => void;
  user: UserProfile;
  updateUser: (patch: Partial<UserProfile>) => void;
  familyMembers: FamilyMember[];
  saveFamilyMember: (member: FamilyMember) => void;
  city: string;
  province: string;
  setLocation: (province: string, city: string) => void;
  preselectedServiceId: string | null;
  setPreselectedServiceId: (id: string | null) => void;
  preselectedHospitalId: string | null;
  setPreselectedHospitalId: (id: string | null) => void;
  orders: OrderItem[];
  createOrder: (input: {
    companionId: string;
    serviceId: string;
    hospitalName: string;
    department: string;
    visitDate: string;
    patientName: string;
    patientPhone: string;
    note?: string;
  }) => OrderItem;
  markOrderPaid: (orderId: string) => void;
  cancelOrder: (orderId: string, reason: string) => void;
  submitReview: (orderId: string) => void;
  reports: MedicalReport[];
  addReport: (report: Omit<MedicalReport, "id" | "monthGroup">) => MedicalReport;
  deleteReport: (reportId: string) => void;
  compareRecords: CompareRecord[];
  medications: MedicationRecord[];
  saveMedication: (med: Omit<MedicationRecord, "id"> & { id?: string }) => void;
  registrations: RegistrationRecord[];
  addRegistration: (reg: Omit<RegistrationRecord, "id" | "createdAt" | "status">) => void;
  toast: ToastMessage | null;
  showToast: (text: string, kind?: ToastMessage["kind"]) => void;
  shareOpen: boolean;
  setShareOpen: (v: boolean) => void;
  contactOpen: boolean;
  setContactOpen: (v: boolean) => void;
  posterOpen: boolean;
  setPosterOpen: (v: boolean) => void;
  consultCompanion: Companion | null;
  setConsultCompanion: (c: Companion | null) => void;
  serviceSheetCompanion: { companion: Companion; initialServiceId?: string } | null;
  setServiceSheetCompanion: (v: { companion: Companion; initialServiceId?: string } | null) => void;
  uploadReportOpen: boolean;
  setUploadReportOpen: (v: boolean) => void;
}

const PrototypeContext = createContext<PrototypeContextValue | null>(null);

export function PrototypeProvider({ children }: { children: ReactNode }) {
  const [rootTab, setRootTab] = useState<RootTabKey>("home");
  const [homeView, setHomeView] = useState<"portal" | "channels">("portal");
  const [activeTab, setActiveTab] = useState<TabKey>("home");
  const [stack, setStack] = useState<ScreenRoute[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [showLaunchLogin, setShowLaunchLogin] = useState(true);
  const [logoBg, setLogoBgState] = useState<string>("sage-green");
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("bencare_logo_bg");
      if (saved) setLogoBgState(saved);
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLogoBg = useCallback((bg: string) => {
    setLogoBgState(bg);
    try {
      window.localStorage.setItem("bencare_logo_bg", bg);
    } catch {
      // ignore storage errors
    }
  }, []);

  const openLaunchSplash = useCallback(() => {
    setShowLaunchLogin(true);
  }, []);
  const [province, setProvince] = useState("海南省");
  const [city, setCity] = useState("琼海市");
  const setLocation = useCallback((nextProvince: string, nextCity: string) => {
    if (!isValidLocation(nextProvince, nextCity)) return;
    setProvince(nextProvince);
    setCity(nextCity);
  }, []);
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | null>(null);
  const [preselectedHospitalId, setPreselectedHospitalId] = useState<string | null>(null);

  const [user, setUser] = useState<UserProfile>({
    nickname: "张阿姨",
    phone: "13800136688",
    phoneMasked: "138****6688",
    age: 68,
    gender: "女",
  });

  const [orders, setOrders] = useState<OrderItem[]>(INITIAL_ORDERS);
  const [relatives, setRelatives] = useState<FamilyMember[]>([
    { id: "family-1", name: "李大爷", relationship: "配偶", phone: "13900136688", age: 70, gender: "男" },
  ]);
  const familyMembers: FamilyMember[] = [
    { id: "self", name: user.nickname, relationship: "本人", phone: user.phone, age: user.age, gender: user.gender },
    ...relatives,
  ];
  const [reports, setReports] = useState<MedicalReport[]>(INITIAL_REPORTS);
  const [compareRecords] = useState<CompareRecord[]>(INITIAL_COMPARE_RECORDS);
  const [medications, setMedications] = useState<MedicationRecord[]>(INITIAL_MEDICATIONS);
  const [registrations, setRegistrations] = useState<RegistrationRecord[]>(INITIAL_REGISTRATIONS);

  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [posterOpen, setPosterOpen] = useState(false);
  const [consultCompanion, setConsultCompanion] = useState<Companion | null>(null);
  const [serviceSheetCompanion, setServiceSheetCompanion] = useState<{
    companion: Companion;
    initialServiceId?: string;
  } | null>(null);
  const [uploadReportOpen, setUploadReportOpen] = useState(false);

  const showToast = useCallback((text: string, kind: ToastMessage["kind"] = "success") => {
    const id = Date.now();
    setToast({ id, text, kind });
    window.setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 2200);
  }, []);

  const requireAuth = useCallback(
    (action: () => void) => {
      if (isLoggedIn) {
        action();
      } else {
        setPendingAction(() => action);
        setShowLaunchLogin(true);
      }
    },
    [isLoggedIn],
  );

  const loginWithWechat = useCallback(() => {
    setIsLoggedIn(true);
    setShowLaunchLogin(false);
    showToast("微信授权登录成功");
    if (pendingAction) {
      const fn = pendingAction;
      setPendingAction(null);
      fn();
    }
  }, [pendingAction, showToast]);

  const dismissLaunchLogin = useCallback(() => {
    setShowLaunchLogin(false);
    setPendingAction(null);
  }, []);

  const switchRootTab = useCallback((tab: RootTabKey) => {
    setStack([]);
    setRootTab(tab);
    if (tab === "home") {
      setHomeView("portal");
    }
  }, []);

  const openPortalHome = useCallback(() => {
    setStack([]);
    setRootTab("home");
    setHomeView("portal");
  }, []);

  const switchTab = useCallback(
    (tab: TabKey) => {
      if (tab === "records" && !isLoggedIn) {
        requireAuth(() => {
          setStack([]);
          setRootTab("home");
          setHomeView("channels");
          setActiveTab(tab);
        });
        return;
      }
      setStack([]);
      setRootTab("home");
      setHomeView("channels");
      setActiveTab(tab);
    },
    [isLoggedIn, requireAuth],
  );

  const push = useCallback((screen: ScreenRoute) => {
    setStack((prev) => [...prev, screen]);
  }, []);

  useEffect(() => {
  }, [push]);

  const pop = useCallback(() => {
    setStack((prev) => prev.slice(0, -1));
  }, []);

  const resetToTab = useCallback((tab: TabKey) => {
    setStack([]);
    setRootTab("home");
    setHomeView("channels");
    setActiveTab(tab);
  }, []);

  const updateUser = useCallback((patch: Partial<UserProfile>) => {
    setUser((prev) => {
      const next = { ...prev, ...patch };
      if (patch.phone && patch.phone.length >= 11) {
        next.phoneMasked = `${patch.phone.slice(0, 3)}****${patch.phone.slice(-4)}`;
      }
      return next;
    });
  }, []);

  const saveFamilyMember = useCallback((member: FamilyMember) => {
    if (member.id === "self") {
      updateUser({ nickname: member.name, phone: member.phone, age: member.age, gender: member.gender });
      return;
    }
    setRelatives((previous) => upsertFamilyMember(previous, member));
  }, [updateUser]);

  const createOrder = useCallback(
    (input: {
      companionId: string;
      serviceId: string;
      hospitalName: string;
      department: string;
      visitDate: string;
      patientName: string;
      patientPhone: string;
      note?: string;
    }) => {
      const comp = COMPANIONS.find((c) => c.id === input.companionId) ?? COMPANIONS[0]!;
      const svc = SERVICE_PACKAGES.find((s) => s.id === input.serviceId) ?? SERVICE_PACKAGES[1]!;
      const hosp = HOSPITALS.find((h) => h.name === input.hospitalName) ?? HOSPITALS[0]!;
      const created: OrderItem = {
        id: `o-${Date.now()}`,
        orderNo: `202612${String(Math.floor(100000 + Math.random() * 899999))}`,
        serviceId: svc.id,
        serviceName: svc.name,
        companionId: comp.id,
        companionName: comp.name,
        companionInitials: comp.initials,
        companionTone: comp.avatarTone,
        companionPhone: comp.phone,
        hospitalName: hosp.name,
        department: input.department,
        meetingPoint: "门诊大厅导诊台",
        visitDate: input.visitDate,
        patientName: input.patientName,
        patientPhone: input.patientPhone,
        ...(input.note ? { note: input.note } : {}),
        amount: svc.price,
        status: "pending_pay",
        createdAt: "2026-11-30 14:05",
      };
      setOrders((prev) => [created, ...prev]);
      return created;
    },
    [],
  );

  const markOrderPaid = useCallback((orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: "pending_service" } : o)),
    );
  }, []);

  const cancelOrder = useCallback((orderId: string, reason: string) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const wasPaid = o.status === "pending_service";
        return {
          ...o,
          status: "cancelled",
          cancelReason: reason,
          ...(wasPaid ? { refundStatus: "refunding" as const } : {}),
        };
      }),
    );
  }, []);

  const submitReview = useCallback((orderId: string) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, reviewed: true } : o)));
  }, []);

  const addReport = useCallback((report: Omit<MedicalReport, "id" | "monthGroup">) => {
    const monthGroup = report.reportDate.slice(0, 7);
    const created: MedicalReport = {
      ...report,
      id: `rep-${Date.now()}`,
      monthGroup,
    };
    setReports((prev) => [created, ...prev]);
    return created;
  }, []);

  const deleteReport = useCallback((reportId: string) => {
    setReports((prev) => prev.filter((r) => r.id !== reportId));
  }, []);

  const saveMedication = useCallback((med: Omit<MedicationRecord, "id"> & { id?: string }) => {
    if (med.id) {
      setMedications((prev) => prev.map((m) => (m.id === med.id ? { ...med, id: med.id } : m)));
    } else {
      setMedications((prev) => [{ ...med, id: `m-${Date.now()}` }, ...prev]);
    }
  }, []);

  const addRegistration = useCallback(
    (reg: Omit<RegistrationRecord, "id" | "createdAt" | "status">) => {
      const created: RegistrationRecord = {
        ...reg,
        id: `reg-${Date.now()}`,
        createdAt: "2026-11-30 14:12",
        status: "pending",
      };
      setRegistrations((prev) => [created, ...prev]);
    },
    [],
  );

  return (
    <PrototypeContext.Provider
      value={{
        rootTab,
        switchRootTab,
        homeView,
        openPortalHome,
        activeTab,
        stack,
        switchTab,
        push,
        pop,
        resetToTab,
        isLoggedIn,
        showLaunchLogin,
        dismissLaunchLogin,
        openLaunchSplash,
        logoBg,
        setLogoBg,
        loginWithWechat,
        requireAuth,
        user,
        updateUser,
        familyMembers,
        saveFamilyMember,
        city,
        province,
        setLocation,
        preselectedServiceId,
        setPreselectedServiceId,
        preselectedHospitalId,
        setPreselectedHospitalId,
        orders,
        createOrder,
        markOrderPaid,
        cancelOrder,
        submitReview,
        reports,
        addReport,
        deleteReport,
        compareRecords,
        medications,
        saveMedication,
        registrations,
        addRegistration,
        toast,
        showToast,
        shareOpen,
        setShareOpen,
        contactOpen,
        setContactOpen,
        posterOpen,
        setPosterOpen,
        consultCompanion,
        setConsultCompanion,
        serviceSheetCompanion,
        setServiceSheetCompanion,
        uploadReportOpen,
        setUploadReportOpen,
      }}
    >
      {children}
    </PrototypeContext.Provider>
  );
}

export function usePrototype() {
  const ctx = useContext(PrototypeContext);
  if (!ctx) throw new Error("usePrototype must be used inside PrototypeProvider");
  return ctx;
}
