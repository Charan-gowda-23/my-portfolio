export interface ProjectItem {
  id: number;
  title: string;
  description: string;
  tags: string[];
  iconType: "iv-bag" | "robot";
  statusText: string;
  statusColor: string;
  metrics?: {
    label1: string;
    value1: string;
    label2: string;
    value2: string;
    progressWidth?: string;
  };
}

export const projectsData: ProjectItem[] = [
  {
    id: 1,
    title: "IoT IV Bag Monitoring System",
    description: "A smart healthcare setup designed to monitor intravenous fluid levels in real time. Utilizes load cells linked with HX711 operational conversion modules to transmit data securely onto the Blynk cloud node architecture.",
    tags: ["Blynk IoT", "ESP32 / NodeMCU", "Load Cell", "HX711"],
    iconType: "iv-bag",
    statusText: "Blynk Online",
    statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    metrics: {
      label1: "Weight Sensor:",
      value1: "245g",
      label2: "Alert Threshold:",
      value2: "STATUS: NORMAL",
      progressWidth: "w-[45%]"
    }
  },
  {
    id: 2,
    title: "Mobile Pick & Place Robot",
    description: "A wireless robotic vehicle integrated with a multi-axis mechanical gripper assembly. Handled remotely over custom mobile controller channels routing operational data signals into high-current motor drivers.",
    tags: ["Arduino", "L298N Driver", "Servo Motors", "Bluetooth Assembly"],
    iconType: "robot",
    statusText: "HC-05 Paired",
    statusColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    metrics: {
      label1: "Control Interface:",
      value1: "Android APK App",
      label2: "Gripper Mechanism:",
      value2: "RELEASED (OPEN)"
    }
  }
];