"use client";
import { useState } from 'react';
import NavbarAR from './ar/NavbarAR';
import HeroAR from './ar/HeroAR';
import VisionAR from './ar/VisionAR';
import AboutAR from './ar/AboutAR';
import CentersAR from './ar/CentersAR';
import StatisticsAR from './ar/StatisticsAR';
import CoursesAR from './ar/CoursesAR';
import PartnersAR from './ar/PartnersAR';
import FooterAR from './ar/FooterAR';
import ChatBot from './ar/ChatBotAR';
import { RegisterModal, InfoModal, CourseModal } from './ar/ModalsAR';

export default function ArPage({ onSwitchLang }) {
  const [modalState, setModalState] = useState({
      register: false,
      info: false,
      course: false
  });
  const [selectedCourse, setSelectedCourse] = useState(null);

  const openRegister = () => setModalState(prev => ({ ...prev, register: true }));
  const openInfo = () => setModalState(prev => ({ ...prev, info: true }));
  const openCourse = (course) => {
      setSelectedCourse(course);
      setModalState(prev => ({ ...prev, course: true }));
  };

  const closeModals = () => setModalState({ register: false, info: false, course: false });

  return (
    <div dir="rtl" className="font-sans">
      <NavbarAR onSwitchLang={onSwitchLang} />
      <HeroAR onOpenRegister={openRegister} onOpenInfo={openInfo} />
    <ChatBot />
      <VisionAR />
      <AboutAR />
        <StatisticsAR />
      <PartnersAR />
      <CentersAR />

      {/*
         <CoursesAR onEnroll={openCourse} />
      
      */}

   
   
      <FooterAR />

      {/* Modals */}
      <RegisterModal isOpen={modalState.register} onClose={closeModals} />
      <InfoModal isOpen={modalState.info} onClose={closeModals} />
      <CourseModal isOpen={modalState.course} onClose={closeModals} course={selectedCourse} />
    </div>
  );
}
