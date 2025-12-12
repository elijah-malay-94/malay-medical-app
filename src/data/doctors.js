// sample data - replace images & text with real content
const doctors = [
  {
    id:1,
    name:"Dr. A. Kumar",
    assistant:"Nurse Bela",
    img:"/src/assets/placeholder-doctor.jpg",
    assistantImg:"/src/assets/placeholder-assistant.jpg",
    desc:"Dr. Kumar is experienced in family medicine and preventive care. Nurse Bela assists with patient intake and follow-ups.",
  },
  // copy to make 9 entries
];
while(doctors.length < 9){
  const i = doctors.length + 1;
  doctors.push({
    id:i,
    name:`Dr. Name ${i}`,
    assistant:`Assistant ${i}`,
    img:"/src/assets/placeholder-doctor.jpg",
    assistantImg:"/src/assets/placeholder-assistant.jpg",
    desc:`Short paragraph about Dr. ${i} and the services they provide.`,
  })
}
export default doctors;
