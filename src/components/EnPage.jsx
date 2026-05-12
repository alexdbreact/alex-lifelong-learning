"use client";
import { useState } from 'react';
import NavbarEN from './en/NavbarEN';
import HeroEN from './en/HeroEN';
import VisionEN from './en/VisionEN';
import AboutEN from './en/AboutEN';
import CentersEN from './en/CentersEN';
import StatisticsEN from './en/StatisticsEN';
import CoursesEN from './en/CoursesEN';
import PartnersEN from './en/PartnersEN';
import FooterEN from './en/FooterEN';
import { RegisterModal, InfoModal, CourseModal } from './en/ModalsEN';
import ChatBot from './en/ChatBotEN';

export default function EnPage({ onSwitchLang }) {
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
    <div dir="ltr" className="font-sans">
      <NavbarEN onSwitchLang={onSwitchLang} />
      <HeroEN onOpenRegister={openRegister} onOpenInfo={openInfo} />
          <ChatBot />

      <VisionEN />
      <AboutEN />
        <PartnersEN />
      <CentersEN />
      <StatisticsEN />
      <CoursesEN onEnroll={openCourse} />
    
      <FooterEN />

      {/* Modals */}
      <RegisterModal isOpen={modalState.register} onClose={closeModals} />
      <InfoModal isOpen={modalState.info} onClose={closeModals} />
      <CourseModal isOpen={modalState.course} onClose={closeModals} course={selectedCourse} />
    </div>
  );
}
