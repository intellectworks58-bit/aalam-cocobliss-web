"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import type { ProjectId } from "@/data/projects";
import type { EnquiryProjectChoice } from "@/app/api/enquiry/route";

interface EnquiryModalState {
  isOpen: boolean;
  defaultProject: EnquiryProjectChoice;
  plotInterest?: string;
}

interface BrochureModalState {
  isOpen: boolean;
  projectId: ProjectId;
  initialPage: number;
}

interface AppContextValue {
  enquiryModal: EnquiryModalState;
  brochureModal: BrochureModalState;
  openEnquiry: (opts?: {
    project?: EnquiryProjectChoice;
    plotInterest?: string;
  }) => void;
  closeEnquiry: () => void;
  openBrochure: (projectId?: ProjectId, initialPage?: number) => void;
  closeBrochure: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [enquiryModal, setEnquiryModal] = useState<EnquiryModalState>({
    isOpen: false,
    defaultProject: "Aalam",
  });

  const [brochureModal, setBrochureModal] = useState<BrochureModalState>({
    isOpen: false,
    projectId: "aalam",
    initialPage: 1,
  });

  const openEnquiry = useCallback(
    (opts?: { project?: EnquiryProjectChoice; plotInterest?: string }) => {
      setEnquiryModal({
        isOpen: true,
        defaultProject: opts?.project ?? "Aalam",
        plotInterest: opts?.plotInterest,
      });
    },
    []
  );

  const closeEnquiry = useCallback(() => {
    setEnquiryModal((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const openBrochure = useCallback(
    (projectId: ProjectId = "aalam", initialPage = 1) => {
      setBrochureModal({
        isOpen: true,
        projectId,
        initialPage,
      });
    },
    []
  );

  const closeBrochure = useCallback(() => {
    setBrochureModal((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return (
    <AppContext.Provider
      value={{
        enquiryModal,
        brochureModal,
        openEnquiry,
        closeEnquiry,
        openBrochure,
        closeBrochure,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppModal() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppModal must be used inside AppProvider");
  }
  return ctx;
}
