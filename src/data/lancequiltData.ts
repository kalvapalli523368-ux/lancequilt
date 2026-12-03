export interface PracticeSectionItem {
  id: string;
  index: string;
  label: string;
  title: string;
  description: string;
  keyPoints: string[];
}

export const COMPANY_INFO = {
  name: 'Lancequilt',
  tagline: 'Electronics · IoT Consulting · Technical Recruitment',
  shortLocation: 'Madhapur, Hyderabad',
  footerLocation: 'MADHAPUR, HYDERABAD - 500081',
  addressLines: [
    'Unit No 602A, Jain Sadguru Capital Park,',
    'Capital Pk Rd, Opp. Karachi Bakery, VIP Hills,',
    'Silicon Valley, Madhapur, Hyderabad - 500081',
  ],
  fullAddress:
    'Unit No 602A, Jain Sadguru Capital Park, Capital Pk Rd, Opp. Karachi Bakery, VIP Hills, Silicon Valley, Madhapur, Hyderabad - 500081',
  email: 'lancequilt.com',
  hours: 'Mon – Fri · 09:30 – 18:30 IST',
};

export const PRACTICE_SECTIONS: PracticeSectionItem[] = [
  {
    id: 'electronics',
    index: '01',
    label: 'Electronics Engineering',
    title: 'Board-level hardware built for manufacturing.',
    description:
      'We design schematics, multi-layer PCBs, and low-power sensor front-ends engineered for real production tolerances—from component selection and layout through prototype bring-up.',
    keyPoints: [
      'Schematic capture & 4–12 layer PCB layout',
      'Power management, BMS & BOM optimization',
      'Board bring-up & pre-compliance validation',
    ],
  },
  {
    id: 'iot',
    index: '02',
    label: 'IoT Consulting',
    title: 'Reliable edge-to-cloud systems in the field.',
    description:
      'We architect connected devices and industrial telemetry pipelines across BLE, LoRaWAN, NB-IoT, and Embedded Linux—focusing on deterministic firmware, OTA updates, and long-term uptime.',
    keyPoints: [
      'FreeRTOS, Zephyr & Embedded Linux firmware',
      'BLE, LoRaWAN, Modbus & MQTT telemetry',
      'Secure provisioning & dual-bank OTA updates',
    ],
  },
  {
    id: 'recruitment',
    index: '03',
    label: 'Technical Recruitment',
    title: 'Hardware and firmware engineers vetted by practitioners.',
    description:
      'Instead of keyword-matching resumes, our engineers evaluate embedded, PCB, and IoT candidates directly—delivering focused shortlists for R&D teams in Hyderabad and across India.',
    keyPoints: [
      'Embedded C/C++, RTOS & Yocto Linux hiring',
      'PCB layout, hardware design & RF specialists',
      'Permanent & contract-to-hire R&D placements',
    ],
  },
];
