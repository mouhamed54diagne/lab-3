export type Contact = {
  id: string;
  name: string;
  program: string;
};

export type Message = {
  id: string;
  text: string;
  sent: boolean;
  time: string;
};

export const CONTACTS: Contact[] = [
  { id: "c1", name: "Aminata Diallo", program: "Computer Science — L3" },
  { id: "c2", name: "Moussa Fall", program: "Electrical Engineering — L2" },
  { id: "c3", name: "Fatou Ndiaye", program: "Computer Science — M1" },
  { id: "c4", name: "Ibrahima Sow", program: "Mechanical Engineering — L3" },
  { id: "c5", name: "Awa Ba", program: "Data Science — M1" },
  { id: "c6", name: "Cheikh Diop", program: "Civil Engineering — L2" },
  { id: "c7", name: "Mariama Sy", program: "Cybersecurity — M2" },
  { id: "c8", name: "Ousmane Gueye", program: "Computer Science — L1" },
  { id: "c9", name: "Khadija Kane", program: "Robotics — M1" },
  { id: "c10", name: "Modou Sarr", program: "Electrical Engineering — L3" },
  { id: "c11", name: "Ndèye Mbaye", program: "Software Engineering — L2" },
  { id: "c12", name: "Babacar Thiam", program: "Data Science — L3" },
  { id: "c13", name: "Coumba Seck", program: "Computer Science — L2" },
  { id: "c14", name: "Pape Ndao", program: "Mechanical Engineering — L1" },
  { id: "c15", name: "Sokhna Cissé", program: "AI & ML — M2" },
];

export const INITIAL_MESSAGES: Message[] = [
  {
    id: "m1",
    text: "Salut ! Tu as avancé sur le Lab 3 d'Expo Router ?",
    sent: false,
    time: "10:12",
  },
  {
    id: "m2",
    text: "Oui, je viens de mettre en place les tabs et le stack !",
    sent: true,
    time: "10:13",
  },
  {
    id: "m3",
    text: "Top ! N'oublie pas la route dynamique [id].tsx et la modale.",
    sent: false,
    time: "10:14",
  },
  {
    id: "m4",
    text: "C'est fait, tout fonctionne sans double header 👍",
    sent: true,
    time: "10:15",
  },
];
