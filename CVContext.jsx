import React, { createContext, useState } from "react";

export const CVContext = createContext();

export function CVProvider({ children }) {
  const [cvData, setCvData] = useState({
    photo: "",
    givenName: "",
    familyName: "",
    jobTitle: "",
    email: "",
    phone: "",
    address: "",
    postCode: "",
    city: "",
    education: "",
    skills: "",
    languages: "",
    hobbies: ""
  });

  return (
    <CVContext.Provider value={{ cvData, setCvData }}>
      {children}
    </CVContext.Provider>
  );
}
