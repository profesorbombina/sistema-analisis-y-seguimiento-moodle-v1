export type DemoReport={id:string;course:string;createdAt:string;students:number;delivery:number;average:number;highRisk:number;status:"Completado"|"Procesando"};
export const initialReports:DemoReport[]=[
 {id:"demo-001",course:"Informática Profesional · 2026",createdAt:"18/06/2026",students:34,delivery:78,average:7.4,highRisk:5,status:"Completado"},
 {id:"demo-002",course:"Redes II · Comisión A",createdAt:"11/06/2026",students:28,delivery:71,average:6.8,highRisk:7,status:"Completado"},
 {id:"demo-003",course:"Sistemas Operativos",createdAt:"03/06/2026",students:42,delivery:84,average:8.1,highRisk:3,status:"Completado"},
];
export function getReports():DemoReport[]{if(typeof window==="undefined")return initialReports;const saved=localStorage.getItem("moodle-demo-reports");return saved?JSON.parse(saved):initialReports;}
export function saveReport(report:DemoReport){const reports=[report,...getReports()];localStorage.setItem("moodle-demo-reports",JSON.stringify(reports));return reports;}
export function getReport(id:string){return getReports().find(report=>report.id===id)}
