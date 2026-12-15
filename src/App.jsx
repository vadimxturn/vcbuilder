import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";

const U = "https://vcbuilderinc.com/wp-content/uploads/2026/03/";

/* ---------- icons (copied from the live site) ---------- */
const ICONS = {
  kitchen: "0 0 32 32#M31.3 5.9H20C19.6 5.9 19.3 6.2 19.3 6.6V16.7H0.6C0.3 16.7 0 17.0 0 17.4V29.9C0 30.3 0.3 30.6 0.6 30.6H31.3C31.6 30.6 32 30.3 32 29.9V6.6C32 6.2 31.6 5.9 31.3 5.9ZM30.6 7.3V14.9H20.6V7.3H30.6ZM13.8 26.4H19.3V29.2H13.8V26.4ZM19.3 25.0H13.8V22.2H19.3V25.0ZM19.3 20.9H13.8V18.1H19.3V20.9ZM1.3 18.1H12.4V29.2H1.3V18.1ZM20.6 29.2V16.3H30.6V29.2H20.6Z|M10.4 22.2H3.4C3.0 22.2 2.7 22.5 2.7 22.9V27.1C2.7 27.5 3.0 27.8 3.4 27.8H10.4C10.8 27.8 11.1 27.5 11.1 27.1V22.9C11.1 22.5 10.8 22.2 10.4 22.2ZM9.7 26.5H4.1V23.6H9.7V26.5Z|M10.4 5.7V2.0C10.4 1.6 10.0 1.3 9.7 1.3H4.1C3.7 1.3 3.4 1.6 3.4 2.0V5.7L0.3 8.7C0.1 8.9 0.1 9.2 0.2 9.5C0.3 9.7 0.5 9.9 0.8 9.9H13.0C13.2 9.9 13.5 9.7 13.6 9.5C13.7 9.2 13.6 8.9 13.4 8.7L10.4 5.7ZM9.0 2.7V5.4H4.8V2.7H9.0ZM2.5 8.5L4.4 6.7H9.4L11.3 8.5H2.5Z|M10.4 19.5H8.9C8.5 19.5 8.2 19.8 8.2 20.1C8.2 20.5 8.5 20.8 8.9 20.8H10.4C10.8 20.8 11.1 20.5 11.1 20.1C11.1 19.8 10.8 19.5 10.4 19.5Z|M22.7 10.5C22.3 10.5 22.0 10.8 22.0 11.1V11.8C22.0 12.1 22.3 12.5 22.7 12.5C23.1 12.5 23.4 12.1 23.4 11.8V11.1C23.4 10.8 23.1 10.5 22.7 10.5Z|M22.7 18.7C22.3 18.7 22.0 19.0 22.0 19.4V20.0C22.0 20.4 22.3 20.7 22.7 20.7C23.1 20.7 23.4 20.4 23.4 20.0V19.4C23.4 19.0 23.1 18.7 22.7 18.7Z|M6.1 20.8C6.5 20.8 6.8 20.5 6.8 20.1C6.8 19.8 6.5 19.5 6.1 19.5C5.8 19.5 5.5 19.8 5.5 20.1C5.5 20.5 5.8 20.8 6.1 20.8Z|M3.4 20.8C3.8 20.8 4.1 20.5 4.1 20.1C4.1 19.8 3.8 19.5 3.4 19.5C3.0 19.5 2.7 19.8 2.7 20.1C2.7 20.5 3.0 20.8 3.4 20.8Z",
  bath: "0 0 32 32#M16.0 20.4H14.1C12.7 20.4 11.5 19.3 11.5 17.9V15.9C11.5 14.5 12.7 13.4 14.1 13.4H16.0C16.9 13.4 16.9 14.7 16.0 14.7H14.1C13.4 14.7 12.9 15.3 12.9 15.9V17.9C12.9 18.5 13.4 19.1 14.1 19.1H16.0C16.9 19.1 16.9 20.4 16.0 20.4Z|M31.8 20.3C31.3 19.5 30.3 19.1 29.4 19.1C28.9 19.1 28.5 19.2 28.1 19.4V0.6C28.1 -0.2 26.8 -0.2 26.8 0.6V20.6C26.1 21.3 24.9 21.3 24.3 20.5V0.6C24.3 -0.2 23.0 -0.2 23.0 0.6V19.3C22.6 19.2 22.2 19.1 21.7 19.1C21.3 19.1 20.9 19.2 20.5 19.4V0.6C20.5 -0.2 19.2 -0.2 19.1 0.6V20.9C19.1 21.2 19.3 21.4 19.6 21.5C19.9 21.6 20.3 21.5 20.4 21.2C20.7 20.7 21.2 20.5 21.7 20.5C22.2 20.4 22.7 20.6 23.0 21.0C23.0 21.1 23.1 21.3 23.2 21.3C24.4 22.9 26.9 22.9 28.0 21.3C28.0 21.3 28.0 21.2 28.0 21.2C28.0 21.2 28.1 21.2 28.1 21.2C28.4 20.7 28.8 20.5 29.4 20.5C29.9 20.4 30.4 20.7 30.7 21.1C30.9 21.4 31.4 21.5 31.7 21.3C32.0 21.1 32.0 20.6 31.8 20.3Z|M31.3 0H0.6C0.3 0 0 0.3 0 0.6V31.3C0 31.6 0.3 31.9 0.6 31.9H31.3C31.6 31.9 31.9 31.6 31.9 31.3V0.6C31.9 0.3 31.6 0 31.3 0ZM1.3 18.5H3.8V19.8C3.9 20.7 5.2 20.7 5.2 19.8V16C5.2 15.0 3.9 15.0 3.8 16V17.2H1.3V5.1H4.2L6.1 7.0C5.5 8.0 5.6 9.3 6.5 10.1L7.8 11.4C8.1 11.7 8.6 11.7 8.8 11.4L11.5 8.7C11.8 8.5 11.8 8.0 11.5 7.8L10.2 6.4C9.7 5.9 9.0 5.7 8.3 5.7C7.9 5.7 7.4 5.8 7.0 6.0L5.0 4.0C4.9 3.8 4.7 3.8 4.5 3.8H1.3V1.3H15.3V30.6H1.3V18.5ZM8.3 7.0C8.7 7.0 9.0 7.2 9.2 7.4L10.0 8.3L8.3 10.0L7.5 9.1C6.7 8.4 7.3 7.0 8.3 7.0ZM30.6 30.6H16.7V1.3H30.6V30.6Z",
  paint: "0 0 32 32#M13.8 24.4V17.3H9.3V24.4C9.3 24.8 7.9 24.8 7.9 24.4V16.6C7.9 16.2 8.2 15.9 8.6 15.9H14.5C14.8 15.9 15.1 16.2 15.1 16.6V24.4C15.1 24.8 13.8 24.8 13.8 24.4Z|M23.2 22.4H17.6C17.2 22.4 16.9 22.1 16.9 21.7V16.6C16.9 16.2 17.2 15.9 17.6 15.9H23.2C23.6 15.9 23.9 16.2 23.9 16.6V21.7C23.9 22.1 23.6 22.4 23.2 22.4ZM18.3 21.1H22.5V17.3H18.3V21.1Z|M18.8 13.2H13.1C12.7 13.2 12.4 12.9 12.4 12.5C12.4 12.1 12.7 11.8 13.1 11.8H18.8C19.2 11.8 19.5 12.1 19.5 12.5C19.5 12.9 19.2 13.2 18.8 13.2Z|M27.9 16.1C28.0 16.2 28.2 16.3 28.3 16.3C28.5 16.3 28.7 16.2 28.9 16.0L31.1 13.4C31.2 13.3 31.3 13.1 31.3 12.9C31.3 12.7 31.2 12.5 31.0 12.4L27.1 9.1V3.2C27.1 2.8 26.8 2.5 26.4 2.5H22.9C22.5 2.5 22.2 2.8 22.2 3.2V5.0L16.4 0.1C16.1 -0.0 15.8 -0.0 15.5 0.1L0.9 12.4C0.7 12.5 0.6 12.7 0.6 12.9C0.6 13.1 0.7 13.3 0.8 13.4L3.0 16.0C3.3 16.3 3.7 16.4 4.0 16.1L4.8 15.5V27.4H4.6C3.5 27.4 2.6 28.4 2.6 29.5V31.3C2.6 31.6 2.9 32 3.3 32H28.6C29.0 32 29.3 31.6 29.3 31.3V29.5C29.3 28.4 28.4 27.4 27.3 27.4H27.1V15.5L27.9 16.1ZM23.6 3.9H25.7V8.0L23.6 6.2V3.9ZM3.6 14.6L2.3 13.0L16 1.5L29.6 13.0L28.3 14.6L16.4 4.7C16.3 4.5 16.1 4.5 16 4.5C15.8 4.5 15.6 4.5 15.5 4.7L3.6 14.6ZM6.2 25.7H17.2V27.4H6.2V25.7ZM27.9 29.5V30.6H4.0V29.5C4.0 29.1 4.3 28.8 4.6 28.8H27.3C27.6 28.8 27.9 29.1 27.9 29.5ZM25.7 27.4H18.6V25.0C18.6 24.6 18.3 24.3 17.9 24.3H6.2V14.3L16 6.1L25.7 14.3V27.4Z",
  shower: "0 0 32 32#M23.5 15.9C23.1 15.9 22.8 15.6 22.8 15.3V13.1C22.8 12.8 23.1 12.5 23.5 12.5C23.9 12.5 24.2 12.8 24.2 13.1V15.3C24.2 15.6 23.9 15.9 23.5 15.9Z|M11.7 12.5C11.3 12.5 11.0 12.2 11.0 11.8V10.3C11.0 9.9 11.3 9.6 11.7 9.6C12.0 9.6 12.3 9.9 12.3 10.3V11.8C12.3 12.2 12.0 12.5 11.7 12.5Z|M11.7 16.8C11.3 16.8 11.0 16.5 11.0 16.1V14.6C11.0 14.2 11.3 13.9 11.7 13.9C12.0 13.9 12.3 14.2 12.3 14.6V16.1C12.3 16.5 12.0 16.8 11.7 16.8Z|M14.4 10.3C14.1 10.3 13.8 10.0 13.8 9.6V8.1C13.8 7.7 14.1 7.4 14.4 7.4C14.8 7.4 15.1 7.7 15.1 8.1V9.6C15.1 10.0 14.8 10.3 14.4 10.3Z|M14.4 14.6C14.1 14.6 13.8 14.3 13.8 14.0V12.5C13.8 12.1 14.1 11.8 14.4 11.8C14.8 11.8 15.1 12.1 15.1 12.5V14.0C15.1 14.3 14.8 14.6 14.4 14.6Z|M14.4 19.0C14.1 19.0 13.8 18.7 13.8 18.3V16.8C13.8 16.4 14.1 16.1 14.4 16.1C14.8 16.1 15.1 16.4 15.1 16.8V18.3C15.1 18.7 14.8 19.0 14.4 19.0Z|M28.5 27.1H27.9V0.6C27.9 0.3 27.6 0 27.3 0H4.6C4.3 0 4.0 0.3 4.0 0.6V27.1H3.4C3.0 27.1 2.7 27.4 2.7 27.8V31.3C2.7 31.6 3.0 32 3.4 32H28.5C28.9 32 29.2 31.6 29.2 31.3V27.8C29.2 27.4 28.9 27.1 28.5 27.1ZM21.5 1.3H26.6V27.1H21.5V1.3ZM5.3 12.0H6.0C7.2 12.0 8.1 11.1 8.1 9.9V5.2C8.1 4.6 8.6 4.1 9.2 4.1C9.4 4.1 9.6 4.1 9.7 4.2C9.2 5.2 9.3 6.6 10.2 7.4L10.7 7.9C10.8 8.1 11.0 8.1 11.2 8.1C11.4 8.1 11.6 8.1 11.7 7.9L14.5 5.1C14.8 4.8 14.8 4.4 14.5 4.1L14.0 3.6C13.1 2.7 11.8 2.6 10.7 3.2C10.3 2.9 9.8 2.7 9.2 2.7C7.8 2.7 6.7 3.8 6.7 5.2V9.9C6.7 10.3 6.4 10.6 6.0 10.6H5.3V1.3H20.1V27.1H5.3V12.0ZM13.0 4.6L13.1 4.6L11.2 6.5L11.2 6.5C10.6 5.9 10.6 5.1 11.2 4.6C11.7 4.1 12.5 4.1 13.0 4.6ZM27.8 30.6H4.1V28.5H27.8V30.6Z",
  windows: "0 0 32 32#M15.3 6.5H16.6V28.5H15.3V6.5Z|M19.7 15.6C19.5 15.6 19.4 15.5 19.2 15.4C19.0 15.1 19.0 14.7 19.2 14.4L21.9 11.8C22.2 11.5 22.6 11.5 22.9 11.8C23.1 12.0 23.1 12.5 22.9 12.7L20.2 15.4C20.1 15.5 19.9 15.6 19.7 15.6Z|M10.6 21.3C10.5 21.3 10.3 21.3 10.1 21.1C9.9 20.9 9.9 20.4 10.1 20.2L12.4 17.9C12.7 17.6 13.1 17.6 13.4 17.9C13.6 18.2 13.6 18.6 13.4 18.9L11.1 21.1C11.0 21.3 10.8 21.3 10.6 21.3Z|M19.0 21.4C18.9 21.4 18.7 21.3 18.6 21.2C18.3 20.9 18.3 20.5 18.6 20.2L22.3 16.5C22.6 16.2 23.0 16.2 23.3 16.5C23.5 16.7 23.5 17.2 23.3 17.4L19.5 21.2C19.4 21.3 19.2 21.4 19.0 21.4Z|M9.2 17.0C9.0 17.0 8.9 17.0 8.7 16.8C8.5 16.6 8.5 16.1 8.7 15.9L12.5 12.1C12.7 11.9 13.2 11.9 13.4 12.1C13.7 12.4 13.7 12.8 13.4 13.1L9.7 16.8C9.6 17.0 9.4 17.0 9.2 17.0Z|M31.3 0H0.6C0.3 0 0 0.3 0 0.6V31.3C0 31.6 0.3 32 0.6 32H31.3C31.6 32 32 31.6 32 31.3V0.6C32 0.3 31.6 0 31.3 0ZM1.3 1.3H30.6V2.7H1.3V1.3ZM3.7 7.1C4.6 7.1 5.4 6.8 6.1 6.3V9.4C6.1 11.2 5.3 12.8 4.0 13.9H1.3V6.3C2.0 6.8 2.8 7.1 3.7 7.1ZM1.4 4.1H6.0C5.7 5.1 4.8 5.8 3.7 5.8C2.6 5.8 1.7 5.1 1.4 4.1ZM1.3 16.6V15.3H4.1C4.5 15.3 4.8 15.6 4.8 16C4.8 16.3 4.5 16.6 4.1 16.6H1.3ZM1.3 18.0H1.9C3.1 19.4 3.7 21.1 3.7 22.9C3.7 23.2 4.0 23.5 4.4 23.5C4.8 23.5 5.1 23.2 5.1 22.9C5.1 21.1 4.6 19.4 3.7 18.0H4.1C4.2 18.0 4.3 18.0 4.4 18.0C6.1 19.3 7.2 21.3 7.2 23.4V27.8H1.3V18.0ZM5.7 17.3C6.0 16.9 6.2 16.5 6.2 16C6.2 15.3 5.9 14.8 5.5 14.4C6.7 13.1 7.4 11.3 7.4 9.4V6.3C8.1 6.8 8.9 7.1 9.8 7.1C11.1 7.1 12.2 6.5 12.9 5.5C13.6 6.5 14.7 7.1 16 7.1C17.2 7.1 18.3 6.5 19.0 5.5C19.7 6.5 20.8 7.1 22.1 7.1C23.0 7.1 23.8 6.8 24.5 6.3V9.4C24.5 11.3 25.2 13.1 26.4 14.4C26.0 14.8 25.7 15.3 25.7 16C25.7 16.5 25.9 16.9 26.2 17.3C24.4 18.8 23.4 21.0 23.4 23.4V27.8H8.5V23.4C8.5 21.0 7.5 18.8 5.7 17.3ZM7.6 4.1H12.1C11.8 5.1 10.9 5.8 9.8 5.8C8.8 5.8 7.8 5.1 7.6 4.1ZM13.7 4.1H18.2C17.9 5.1 17.0 5.8 16 5.8C14.9 5.8 14.0 5.1 13.7 4.1ZM19.8 4.1H24.3C24.1 5.1 23.1 5.8 22.1 5.8C21.0 5.8 20.1 5.1 19.8 4.1ZM30.6 16.6H27.8C27.4 16.6 27.1 16.3 27.1 16C27.1 15.6 27.4 15.3 27.8 15.3H30.6V16.6ZM24.7 23.4C24.7 21.3 25.8 19.3 27.5 18.0C27.6 18.0 27.7 18.0 27.8 18.0H28.2C27.3 19.4 26.8 21.1 26.8 22.9C26.8 23.2 27.1 23.5 27.5 23.5C27.9 23.5 28.2 23.2 28.2 22.9C28.2 21.1 28.8 19.4 30.0 18.0H30.6V27.8H24.7V23.4ZM27.9 13.9C26.6 12.8 25.8 11.2 25.8 9.4V6.3C26.5 6.8 27.3 7.1 28.2 7.1C29.1 7.1 29.9 6.8 30.6 6.3V13.9H27.9ZM28.2 5.8C27.1 5.8 26.2 5.1 25.9 4.1H30.5C30.2 5.1 29.3 5.8 28.2 5.8ZM30.6 30.6H1.3V29.2H30.6V30.6Z",
  dryrot: "0 0 32 32#M31.3 19.1H24.3V14.7H31.3C31.6 14.7 31.9 14.4 31.9 14.0C31.9 13.7 31.6 13.3 31.3 13.3H24.3V10.9L28.0 6.3C28.2 6.1 28.2 5.7 28.0 5.5L24.2 0.2C23.9 -0.0 23.3 -0.0 23.1 0.2L19.2 5.5C19.0 5.7 19.0 6.1 19.2 6.3L22.9 10.9V13.3C19.4 13.3 12.5 13.3 9.0 13.3V10.9L12.7 6.3C12.9 6.1 12.9 5.7 12.7 5.5L8.9 0.2C8.6 -0.0 8.0 -0.0 7.7 0.2L3.9 5.5C3.7 5.7 3.7 6.1 3.9 6.3L7.6 10.9V13.3H0.6C0.3 13.3 0.0 13.7 0.0 14.0C0.0 14.4 0.3 14.7 0.6 14.7H7.6V19.1H0.6C0.3 19.1 0.0 19.4 0.0 19.8C0.0 20.2 0.3 20.5 0.6 20.5H7.6V31.3C7.6 31.6 7.9 31.9 8.3 31.9C8.7 31.9 9.0 31.6 9.0 31.3V20.5H22.9V23.6C22.9 24.0 23.2 24.3 23.6 24.3C24.0 24.3 24.3 24.0 24.3 23.6V20.5H31.3C32.2 20.4 32.2 19.1 31.3 19.1ZM23.6 1.8L26.6 5.9L23.6 9.6L20.6 5.9L23.6 1.8ZM8.3 1.8L11.3 5.9L8.3 9.6L5.3 5.9L8.3 1.8ZM16.0 19.1H9.0V14.7H22.9V19.1H16.0Z|M31.3 0.0C23.6 0.0 8.3 -0.0 0.6 0.0C0.3 0.0 0.0 0.3 0.0 0.6V31.3C0.0 31.6 0.3 31.9 0.6 31.9H16.0C16.3 31.9 16.6 31.6 16.6 31.3V28.1H28.4C30.4 28.1 31.9 26.5 31.9 24.6V0.6C31.9 0.3 31.6 0.0 31.3 0.0ZM25.6 26.7C25.6 26.7 15.9 26.7 15.9 26.7H15.0C13.7 26.8 12.7 25.6 12.8 24.3H24.9C24.8 25.2 25.1 26.1 25.6 26.7ZM15.3 30.6H1.3V1.3H15.3V22.9H12.3C12.0 22.9 11.7 23.1 11.6 23.4C10.8 25.8 12.7 28.3 15.3 28.1V30.6ZM28.4 26.7C26.9 26.8 25.8 25.2 26.4 23.8C26.5 23.4 26.2 22.9 25.7 22.9H16.6V1.3H30.6V24.6C30.6 25.8 29.6 26.7 28.4 26.7Z",
  siding: "0 0 32 32#M18.3 31.3C18.4 32.2 19.7 32.2 19.7 31.3V23.9H24.5V31.3C24.5 31.6 24.8 32 25.1 32C25.5 32 25.8 31.6 25.8 31.3V16.6H31.3C31.6 16.6 32 16.3 32 16C32 15.6 31.6 15.3 31.3 15.3H25.8V0.6C25.8 0.3 25.5 0 25.1 0C24.8 0 24.5 0.3 24.5 0.6V8.0H19.7V0.6C19.7 0.3 19.4 0 19.0 0C18.6 0 18.3 0.3 18.3 0.6V15.3H13.6V0.6C13.6 0.3 13.3 0 12.9 0C12.5 0 12.2 0.3 12.2 0.6V8.0H7.5V0.6C7.4 -0.2 6.1 -0.2 6.1 0.6C6.1 4.3 6.1 11.7 6.1 15.3H0.6C0.3 15.3 0 15.6 0 16C0 16.3 0.3 16.6 0.6 16.6H6.1C6.1 20.2 6.1 27.6 6.1 31.3C6.1 31.6 6.4 32 6.8 32C7.1 32 7.5 31.6 7.5 31.3V23.9H12.2V31.3C12.2 31.6 12.5 32 12.9 32C13.3 32 13.6 31.6 13.6 31.3V16.6H18.3V31.3ZM7.5 22.5V9.4H12.2V22.5H7.5ZM24.5 9.4V22.5H19.7C19.7 19.2 19.7 12.7 19.7 9.4H24.5Z|M0 31.3V0.6C0 0.3 0.3 0 0.6 0H31.3C31.6 0 32 0.3 32 0.6V31.3C32 31.6 31.6 32 31.3 32H0.6C0.3 32 0 31.6 0 31.3ZM1.3 1.3V30.6H30.6V1.3H1.3Z",
  trust1: "0 0 32 32#M29.5 19.4V2.8C29.5 2.5 29.2 2.2 28.8 2.2H11.3C11.0 2.2 10.7 2.5 10.7 2.8V4.7H8.8C8.5 4.7 8.2 5.0 8.2 5.3V10.8L3.3 5.9C2.5 5.1 1.3 5.1 0.5 5.9C0.2 6.3 0 6.8 0 7.3C0 7.8 0.2 8.3 0.5 8.7L1.6 9.7L1.0 10.2C0.3 11.0 0.3 12.2 1.0 12.9L5.1 17.0C5.3 17.1 5.4 17.2 5.6 17.2C5.7 17.2 5.9 17.1 6.0 17.0C6.3 16.8 6.3 16.4 6.0 16.1L1.9 12.0C1.8 11.9 1.7 11.7 1.7 11.6C1.7 11.4 1.8 11.3 1.9 11.1L2.5 10.6L8.2 16.3V22.8C8.2 23.0 8.3 23.1 8.4 23.3L13.4 28.3C13.5 28.4 13.7 28.5 13.8 28.5H22.8C23.8 29.2 25.0 29.7 26.3 29.7C29.4 29.7 32 27.2 32 24.1C32 22.1 31.0 20.4 29.5 19.4ZM12 3.5H28.2V18.8C27.8 18.6 27.4 18.5 27 18.5V5.3C27 5.0 26.7 4.7 26.3 4.7H12V3.5ZM1.4 7.8C1.3 7.6 1.2 7.5 1.2 7.3C1.2 7.1 1.3 6.9 1.4 6.8C1.7 6.5 2.1 6.5 2.4 6.8L3.4 7.8L2.5 8.8L1.4 7.8ZM3.3 9.7L4.3 8.7L13.8 18.2L14.5 19.8L12.8 19.2L3.3 9.7ZM14.1 27.2L14.1 27.2V23.2C14.1 22.9 13.8 22.6 13.5 22.6H9.5L9.5 22.6V17.6L12.0 20.1C12.1 20.2 12.1 20.2 12.2 20.3L15.3 21.5C15.4 21.6 15.5 21.6 15.6 21.6C15.7 21.6 15.9 21.5 16.0 21.4C16.2 21.2 16.2 21 16.2 20.7L14.9 17.6C14.9 17.5 14.8 17.4 14.8 17.4L9.5 12.1V6H25.7V18.5C22.9 18.8 20.7 21.2 20.7 24.1C20.7 25.2 21.1 26.3 21.7 27.2H14.1ZM26.3 28.5C23.9 28.5 22 26.5 22 24.1C22 21.7 23.9 19.7 26.3 19.7C28.7 19.7 30.7 21.7 30.7 24.1C30.7 26.5 28.7 28.5 26.3 28.5Z|M26.1 21.7C25.6 22.3 24.5 23.9 24.5 24.7C24.5 25.7 25.3 26.6 26.3 26.6C27.4 26.6 28.2 25.7 28.2 24.7C28.2 23.9 27.1 22.3 26.6 21.7C26.4 21.5 26.2 21.5 26.1 21.7Z|M11.3 9.7H20.7C21.0 9.7 21.3 9.4 21.3 9.1C21.3 8.7 21.0 8.5 20.7 8.5H11.3C11.0 8.5 10.7 8.7 10.7 9.1C10.7 9.4 11.0 9.7 11.3 9.7Z|M24.5 11.6C24.5 11.2 24.2 11 23.8 11H11.3C11.0 11 10.7 11.2 10.7 11.6C10.7 11.9 11.0 12.2 11.3 12.2H23.8C24.2 12.2 24.5 11.9 24.5 11.6Z|M24.5 14.1C24.5 13.7 24.2 13.5 23.8 13.5H13.8C13.5 13.5 13.2 13.7 13.2 14.1C13.2 14.4 13.5 14.7 13.8 14.7H23.8C24.2 14.7 24.5 14.4 24.5 14.1Z|M24.5 16.6C24.5 16.2 24.2 16 23.8 16H16.3C16.0 16 15.7 16.2 15.7 16.6C15.7 16.9 16.0 17.2 16.3 17.2H23.8C24.2 17.2 24.5 16.9 24.5 16.6Z|M22 19.1C22 18.7 21.7 18.5 21.3 18.5H17.6C17.2 18.5 17 18.7 17 19.1C17 19.4 17.2 19.7 17.6 19.7H21.3C21.7 19.7 22 19.4 22 19.1Z",
  trust2: "0 0 32 32#M16 19.5H4.3C4.0 19.5 3.7 19.7 3.7 20.1C3.7 20.4 4.0 20.7 4.3 20.7H16C16.3 20.7 16.6 20.4 16.6 20.1C16.6 19.7 16.3 19.5 16 19.5Z|M16 22H4.3C4.0 22 3.7 22.2 3.7 22.6C3.7 22.9 4.0 23.2 4.3 23.2H16C16.3 23.2 16.6 22.9 16.6 22.6C16.6 22.2 16.3 22 16 22Z|M16 24.5H4.3C4.0 24.5 3.7 24.7 3.7 25.1C3.7 25.4 4.0 25.7 4.3 25.7H16C16.3 25.7 16.6 25.4 16.6 25.1C16.6 24.7 16.3 24.5 16 24.5Z|M16.8 7.5C17.5 7.5 18.0 6.9 18.0 6.2C18.0 5.5 17.5 5 16.8 5C16.1 5 15.5 5.5 15.5 6.2C15.5 6.9 16.1 7.5 16.8 7.5Z|M21.8 7.5C22.5 7.5 23.0 6.9 23.0 6.2C23.0 5.5 22.5 5 21.8 5C21.1 5 20.5 5.5 20.5 6.2C20.5 6.9 21.1 7.5 21.8 7.5Z|M26.8 7.5C27.5 7.5 28.0 6.9 28.0 6.2C28.0 5.5 27.5 5 26.8 5C26.1 5 25.5 5.5 25.5 6.2C25.5 6.9 26.1 7.5 26.8 7.5Z|M17.2 15.7H3.1C1.4 15.7 0 17.1 0 18.8V26.3C0 28.0 1.4 29.5 3.1 29.5H3.7V31.3C3.7 31.7 4.0 32 4.3 32C5.8 32 7.1 30.9 7.4 29.5H17.2C18.9 29.5 20.3 28.0 20.3 26.3V18.8C20.3 17.1 18.9 15.7 17.2 15.7ZM19.1 26.3C19.1 27.4 18.2 28.2 17.2 28.2H6.8C6.5 28.2 6.2 28.5 6.2 28.8C6.2 29.6 5.7 30.3 5 30.6V28.8C5 28.5 4.7 28.2 4.3 28.2H3.1C2.0 28.2 1.2 27.4 1.2 26.3V18.8C1.2 17.8 2.0 17 3.1 17H17.2C18.2 17 19.1 17.8 19.1 18.8V26.3Z|M28.8 0H14.7C13.0 0 11.6 1.4 11.6 3.1V9.3C11.6 11.0 13.0 12.5 14.7 12.5H24.3C24.6 13.9 25.9 15 27.4 15C27.7 15 28.0 14.7 28.0 14.3V12.5H28.8C30.5 12.5 32 11.0 32 9.3V3.1C32 1.4 30.5 0 28.8 0ZM30.7 9.3C30.7 10.4 29.9 11.2 28.8 11.2H27.4C27.0 11.2 26.8 11.5 26.8 11.8V13.6C26.0 13.3 25.5 12.6 25.5 11.8C25.5 11.5 25.2 11.2 24.9 11.2H14.7C13.7 11.2 12.8 10.4 12.8 9.3V3.1C12.8 2.0 13.7 1.2 14.7 1.2H28.8C29.9 1.2 30.7 2.0 30.7 3.1V9.3Z",
  trust3: "0 0 40 40#M15.3 7.7C15.0 7.4 14.5 7.4 14.2 7.7L0.7 21.3C0.2 21.7 0 22.3 0 23.0C0 23.6 0.2 24.2 0.7 24.7C1.1 25.2 1.7 25.4 2.4 25.4C3.0 25.4 3.7 25.2 4.1 24.7L4.6 24.2V34.8C4.6 35.2 5.0 35.6 5.4 35.6H24.2C24.6 35.6 25 35.2 25 34.8V24.2L25.5 24.7C25.9 25.2 26.5 25.4 27.2 25.4C27.9 25.4 28.5 25.2 28.9 24.7C29.4 24.2 29.6 23.6 29.6 23.0C29.6 22.3 29.4 21.7 28.9 21.3L15.3 7.7ZM23.4 34.0H6.2V22.6L14.8 14.0L23.4 22.6V34.0ZM27.8 23.6C27.7 23.8 27.4 23.9 27.2 23.9C27.0 23.9 26.7 23.8 26.6 23.6L15.3 12.4C15.2 12.2 15.0 12.1 14.8 12.1C14.6 12.1 14.4 12.2 14.2 12.4L3.0 23.6C2.8 23.8 2.6 23.9 2.4 23.9C2.2 23.9 1.9 23.8 1.8 23.6C1.6 23.4 1.5 23.2 1.5 23.0C1.5 22.7 1.6 22.5 1.8 22.4L14.8 9.3L27.8 22.4C28.0 22.5 28.1 22.7 28.1 23.0C28.1 23.2 28.0 23.4 27.8 23.6Z|M15.7 25.4H18.5C18.6 25.4 18.7 25.3 18.7 25.3V22.5C18.7 22.4 18.6 22.3 18.5 22.3H15.7C15.6 22.3 15.6 22.4 15.6 22.5V25.3C15.6 25.3 15.6 25.4 15.7 25.4Z|M13.9 22.3H11.0C11.0 22.3 10.9 22.4 10.9 22.5V25.3C10.9 25.3 11.0 25.4 11.0 25.4H13.9C13.9 25.4 14.0 25.3 14.0 25.3V22.5C14.0 22.4 13.9 22.3 13.9 22.3Z|M15.7 30.1H18.5C18.6 30.1 18.7 30.0 18.7 30V27.1C18.7 27.1 18.6 27.0 18.5 27.0H15.7C15.6 27.0 15.6 27.1 15.6 27.1V30C15.6 30.0 15.6 30.1 15.7 30.1Z|M13.9 27.0H11.0C11.0 27.0 10.9 27.1 10.9 27.1V30C10.9 30.0 11.0 30.1 11.0 30.1H13.9C13.9 30.1 14.0 30.0 14.0 30V27.1C14.0 27.1 13.9 27.0 13.9 27.0Z|M39.2 12.1H38.3C38.0 9.5 36.2 7.2 33.7 6.3V5.1C33.7 4.7 33.4 4.3 32.9 4.3H29.8C29.4 4.3 29.0 4.7 29.0 5.1V6.3C26.5 7.2 24.7 9.5 24.4 12.1H23.5C23.1 12.1 22.8 12.5 22.8 12.9C22.8 13.4 23.1 13.7 23.5 13.7H39.2C39.6 13.7 40 13.4 40 12.9C40 12.5 39.6 12.1 39.2 12.1ZM29.0 8.0V9.8C29.0 10.2 29.4 10.6 29.8 10.6C30.2 10.6 30.6 10.2 30.6 9.8V5.9H32.1V9.8C32.1 10.2 32.5 10.6 32.9 10.6C33.4 10.6 33.7 10.2 33.7 9.8V8.0C35.3 8.8 36.5 10.3 36.8 12.1H25.9C26.2 10.3 27.4 8.8 29.0 8.0Z",
};
function Icon({ name }) {
  const [vb, d] = ICONS[name].split("#");
  return (
    <svg viewBox={vb} fill="currentColor" aria-hidden="true">
      {d.split("|").map((p, i) => <path key={i} d={p} />)}
    </svg>
  );
}
const Chevron = () => (<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 6l5 5 5-5" /></svg>);
const Tick = () => (<svg viewBox="0 0 10 10" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 5.2l2 2 4-4.4" /></svg>);
const Spin = () => (<svg viewBox="0 0 12 12" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M6 1.5v2M6 8.5v2M1.5 6h2M8.5 6h2M2.8 2.8l1.4 1.4M7.8 7.8l1.4 1.4M2.8 9.2l1.4-1.4M7.8 4.2l1.4-1.4" /></svg>);

/* ---------- content (copied from vcbuilderinc.com) ---------- */
const PATH = (() => { const p = window.location.pathname.replace(/\.html$/, "").replace(/\/+$/, ""); return p === "" || p === "/index" ? "/" : p; })();
const NAV = [["Home", "/"], ["About", "/about"], ["Services", "/services"], ["Projects", "/projects"], ["Contact", "/contact"]];
const PHONE = "(916) 647-3128";
const TEL = "tel:+19166473128";
const EMAIL = "VCBleads@gmail.com";
const slug = (s) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const TRUST = [
  ["trust1", "Licensed & Insured", "Every installation and remodel is completed with precision, durable materials, and professional standards that stand the test of time."],
  ["trust2", "Clear Communication", "We keep you informed from consultation to final walkthrough, so you’re never left guessing about your project."],
  ["trust3", "Reliable Service", "We show up on time, stay on schedule, and follow through on our commitments."],
];

const SERVICES = [
  ["windows", "Windows & Doors Installation", "Professional installation that improves energy efficiency, security, and curb appeal.", "Windows-Doors-Image-scaled.jpeg"],
  ["dryrot", "Dry Rot Repair", "Thorough removal and structural repair to restore strength and prevent future damage.", "Dry-Rot-Image-scaled.jpeg"],
  ["siding", "Siding & Stucco", "Durable exterior solutions that protect your home while enhancing its appearance.", "Siding-Stock-Photo-scaled.jpeg"],
  ["kitchen", "Kitchen Remodeling", "Functional and modern upgrades tailored to your space, style, and needs.", "Kitchen-Image-2-scaled.jpeg"],
  ["bath", "Bathroom Remodeling", "Complete renovations including shower glass installation and updated finishes.", "Rectangle-13-5.webp"],
  ["paint", "Interior & Exterior Painting", "Clean, professional painting services that refresh and protect your property.", "/img/painting.webp"],
  ["shower", "Shower Glass Door Installation", "Custom shower glass door installation designed for precision fit, clean finishes, and a modern bathroom upgrade.", "/img/shower-glass.webp"],
];

const WHY = [
  ["Professional Installation", "We deliver expert window and door installation, siding services, dry rot repair, and kitchen and bathroom remodeling using proper techniques and quality materials.", "Frame-160.webp"],
  ["Reliable Home Remodeling", "From bathroom renovations to kitchen remodeling and shower glass installation, we focus on durable results and long-term value for homeowners.", "Frame-1309.webp"],
  ["Transparent Estimates", "Clear, detailed construction estimates with no hidden costs — so you understand the full scope of your window, remodeling, or exterior project before work begins.", "Frame-1310.webp"],
  ["Exterior Repair & Protection", "Our siding, stucco, painting, and dry rot repair services help protect your home from structural damage and weather exposure.", "Frame-1311.webp"],
];

const PROJECTS = [
  ["Siding Project Midtown", "Siding", "This siding project upgraded the home’s exterior with durable, modern siding that enhances both protection and curb appeal. The clean lines and updated finish give the home a fresh, well maintained look that will last for years.", "Bathroom-Remodels-Stock-Photo-scaled.jpeg"],
  ["Bathroom Remodel in Folsom", "Bathroom Remodel", "This bathroom remodel features elegant marble tile, a spacious glass walk in shower, and a freestanding soaking tub for a spa like feel. Navy cabinetry and warm brass fixtures add a modern touch to the bright, timeless design.", "Bathroom-Remodels-scaled.jpeg"],
  ["Kitchen Remodel in Rocklin", "Kitchen Remodel", "This kitchen remodel features warm natural wood cabinetry, exposed ceiling beams, and a spacious island designed for both cooking and gathering. The design blends modern finishes with rustic elements to create a bright, welcoming space.", "Kitchen-Image-3-scaled.jpeg"],
  ["Kitchen Remodel Loomis", "Kitchen Remodel", "This kitchen remodel in Loomis, CA features elegant marble surfaces, deep navy cabinetry, and warm brass accents for a modern, timeless look. The space was redesigned to improve both functionality and style with high end finishes throughout.", "Kitchen-Image-2-scaled.jpeg"],
];

const STEPS = [
  ["01", "Frame-178.webp", [["Consultation Booking", 1], ["Consultation Done", 1]], "Consultation & Estimate", "We discuss your goals, assess your property, and provide a clear, detailed estimate for your window installation, remodeling, siding, or repair project."],
  ["02", "Rectangle-15-3.webp", [["Project Scope Finalized", 1], ["Professional Installation Begins", 0]], "Planning & Professional Installation", "Once approved, we finalize materials, timeline, and scope of work before completing the installation or remodel with precision and care."],
  ["03", "Frame-1313.webp", [["Final Walkthrough Completed", 1], ["Project Successfully Delivered", 1]], "Final Review & Completion", "We walk through the finished project with you to ensure everything meets expectations and is completed to a high standard."],
];

const FAQS = [
  ["Do you offer free estimates?", "Yes. VC Builders provides free estimates for homeowners in Sacramento and surrounding areas. Contact us to schedule a consultation and discuss your project."],
  ["Are you licensed and insured?", "Yes. VC Builders is a fully licensed and insured general contractor in California, giving homeowners peace of mind that their project is handled professionally and safely."],
  ["How long does a remodeling project take?", "Project timelines depend on the size and complexity of the project. Smaller renovations may take a few weeks, while larger remodels or additions may take several months."],
  ["Do you help with permits and planning?", "Yes. VC Builders assists with permits, planning, and project management to ensure your construction project follows local Sacramento building requirements."],
  ["How do I get started with my project?", "Getting started is easy. Contact VC Builders to schedule a consultation. We will review your goals, provide recommendations, and prepare an estimate for your project."],
];

const FOOT_SERVICES = ["Window Installation", "Door Installation", "Dry Rot Repair", "Siding Services", "Stucco Work", "Kitchen Remodeling", "Bathroom Remodeling", "Shower Glass Door Installation", "Interior & Exterior Painting"];
const FOOT_LINKS = [["Home", "/"], ["About Us", "/about"], ["Services", "/services"], ["Projects", "/projects"], ["Contact", "/contact"], ["Privacy Policy", "/privacy-policy"]];

/* ---------- helpers ---------- */
/* ---------- sections ---------- */
function Header({ onEstimate }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    const k = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    const mq = window.matchMedia("(min-width:1025px)");
    const r = () => mq.matches && setOpen(false);
    mq.addEventListener("change", r);
    return () => { window.removeEventListener("keydown", k); mq.removeEventListener("change", r); };
  }, [open]);
  const close = () => setOpen(false);
  return (
    <>
      <header className={`hdr ${solid ? "solid" : ""} ${open ? "is-open" : ""}`}>
        <div className="wrap">
          <div className="hdr-left">
            <a href="/" className="hdr-logo" aria-label="VC Builder Inc home"><img src={U + "VC-Builder-Attachment.png"} alt="VC Builder Inc" /></a>
            <ul className="nav">{NAV.map(([l, h]) => <li key={l}><a href={h} className={PATH === h ? "active" : ""} aria-current={PATH === h ? "page" : undefined}>{l}</a></li>)}</ul>
          </div>
          <button className="btn hdr-cta" onClick={onEstimate}>Get a Free Estimate</button>
          <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mmenu" aria-label={open ? "Close menu" : "Open menu"}>
            <span className="burger-txt">{open ? "Close" : "Menu"}</span>
            <span className="burger-ic" aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </header>
      <div id="mmenu" className={`mmenu ${open ? "open" : ""}`} aria-hidden={!open} inert={open ? undefined : ""}>
        <nav className="mmenu-links" aria-label="Mobile">
          {NAV.map(([l, h], i) => (
            <a key={l} href={h} className={PATH === h ? "active" : ""} style={{ transitionDelay: open ? `${80 + i * 55}ms` : "0ms" }} onClick={close}>
              <span className="mm-n">0{i + 1}</span>
              <span className="mm-l">{l}</span>
              <Arrow />
            </a>
          ))}
        </nav>
        <div className="mmenu-foot" style={{ transitionDelay: open ? "380ms" : "0ms" }}>
          <div className="mmenu-btns">
            <button className="btn btn-red" onClick={() => { close(); onEstimate(); }}>Get a Free Estimate <Arrow /></button>
            <a className="btn mm-call" href={TEL}>Call {PHONE}</a>
          </div>
          <div className="mmenu-info">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <span>Mon – Fri · 8:00 AM – 5:00 PM</span>
            <span>Licensed &amp; Insured · CA Lic. #972224</span>
          </div>
        </div>
      </div>
    </>
  );
}


const STRIP = [["Google", "google", 56], ["Yelp", "yelp", 64], ["BBB", "bbb", 52], ["Facebook", "facebook", 58], ["HomeAdvisor", "homeadvisor", 34]];
function LogoStrip() {
  const link = (n) => PLATFORMS.find((p) => p[0] === n)[2];
  const items = (dup) => STRIP.map(([n, f, h]) => (
    <a key={n + (dup ? "-d" : "")} className={dup ? "ps-dup" : ""} href={link(n)} target="_blank" rel="noopener noreferrer" aria-label={`VC Builder on ${n}`} aria-hidden={dup || undefined} tabIndex={dup ? -1 : undefined}>
      <img src={`/img/logos/${f}.webp`} alt={dup ? "" : n} style={{ height: h }} loading="lazy" />
    </a>
  ));
  return (
    <section className="platform-strip" aria-label="Find VC Builder on these platforms">
      <div className="ps-track">{items(false)}{items(true)}</div>
    </section>
  );
}

function Hero({ onEstimate }) {
return <><section className="hero" id="top"><div className="hero-copy"><span className="hero-badge"><ShieldSm />Licensed &amp; Insured · <span className="lg-only">CA </span>Lic. #972224</span><h1><span>Sacramento’s Trusted</span> <span>General Contractor</span></h1><p>Windows, siding, dry rot repair, and kitchen &amp; bath remodels, licensed, insured, and on schedule.</p><div className="hero-actions hero-actions-main"><button className="btn btn-red" onClick={onEstimate}><span className="lg-only">Get a </span>Free Estimate <Arrow /></button><a className="btn hero-secondary" href="/projects"><span className="lg-only">View </span>Our Projects</a></div><a className="hero-rating" href="https://share.google/caiqk32CftFehVIKj" target="_blank" rel="noopener noreferrer"><span className="hr-stars" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <Star key={i} />)}</span><span><b>Rated 4.8+</b> from 36 <span className="lg-only">homeowner </span>reviews</span></a></div></section><LogoStrip /></>;
}

function About() {
  return (
    <section className="hh-about" id="about">
      <div className="wrap wide">
        <div className="hh-about-top">
          <div>
            <span className="label">About VC Builder</span>
            <h2 className="hh-h2">Quality Craftsmanship, Honest Service.</h2>
          </div>
          <div className="hh-about-copy">
            <p>At VC Builder, we are committed to delivering professional window installation, home remodeling, siding, dry rot repair, stucco, and painting services with care and precision.</p>
            <p>We believe every project deserves the same attention we would give our own home. From consultation to completion, we focus on transparency, reliability, and workmanship that stands the test of time. Our goal is simple — provide dependable construction services homeowners can trust.</p>
            <a className="btn" href="/about">Learn More <Arrow /></a>
          </div>
        </div>
        <div className="hh-gallery">
          {[["/img/windows.webp", "Window installation"], [U + "Kitchen-Image-3-scaled.jpeg", "Kitchen remodel in Rocklin"], [U + "Bathroom-Remodels-scaled.jpeg", "Bathroom remodel in Folsom"], ["/img/exterior.webp", "Home exterior"]].map(([src, alt]) => <img key={src} src={src} alt={alt} loading="lazy" />)}
          <a className="hh-circle" href="/projects"><Arrow /><span>View<br />projects</span></a>
        </div>
      </div>
      <div className="facts">
        <div className="wrap wide facts-row">
          {[["#972224", "CA contractor license"], ["7", "Core services"], ["Free", "Project estimates"], ["Veteran", "Owned business"]].map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}
        </div>
      </div>
    </section>
  );
}

function Services({ onEstimate }) {
  return (
    <section className="services">
      <div className="wrap svc-title" id="services">
        <span className="label">Our Services</span>
        <h2 className="hh-h2">Construction &amp; Remodeling Services</h2>
        <p>We provide professional interior and exterior services designed to improve, protect, and upgrade your home with long-lasting results.</p>
      </div>
      <div className="wrap svc-grid">
        {SERVICES.map(([ic, t, d, img]) => (
          <a className="svc-card" key={t} href={`/services#${slug(t)}`}>
            <div className="ph" style={{ backgroundImage: `url(${img.startsWith("/") ? img : U + img})` }} />
            <div className="body">
              <span className="ic"><Icon name={ic} /></span>
              <h2>{t}</h2>
              <p>{d}</p>
            </div>
          </a>
        ))}
        <div className="svc-cta">
          <div>
            <h3>Not sure where to start with your project?</h3>
            <p>Tell us what you have in mind and we’ll give you a clear, no-obligation estimate.</p>
          </div>
          <button className="btn btn-red" onClick={onEstimate}>Get a Free Estimate</button>
        </div>
      </div>
    </section>
  );
}

function WhyChoose() {
  return (
    <>
      <section className="why">
        <div className="wrap">
          <h2 className="label">Why Choose Us</h2>
          <h2 className="statement">We don’t cut corners. We build with care, precision, and integrity every single time. That commitment is why homeowners continue to trust VC Builder with their homes.</h2>
          <div className="collage">
            {["Rectangle-12-3.jpg", "Rectangle-13-3.webp", "Rectangle-14-3.webp"].map((f) => <img key={f} src={U + f} alt="VC Builder project" loading="lazy" />)}
          </div>
        </div>
      </section>
      <WhyBento />
    </>
  );
}

const Arrow = () => (<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>);
const HouseSm = () => (<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true"><path d="M2.5 7.5L8 3l5.5 4.5V13a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5z" /><path d="M6.5 13.5V10h3v3.5" /></svg>);
const ShieldSm = () => (<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true"><path d="M8 1.8l5 1.9v4.1c0 3-2.2 5.4-5 6.4-2.8-1-5-3.4-5-6.4V3.7z" /><path d="M5.8 8l1.6 1.6L10.4 6.6" strokeLinecap="round" /></svg>);
const Estimate = () => (<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true"><rect x="6" y="3.5" width="20" height="25" rx="1" /><path d="M11 3.5V6h10V3.5M10.5 12h11M10.5 16.5h11M10.5 21h6" strokeLinecap="round" /><path d="M19 22.5l2 2 4-4.5" strokeLinecap="round" /></svg>);

function WhyBento() {
  const est = () => window.dispatchEvent(new Event("open-estimate"));
  const row = useRef(null);
  const [slide, setSlide] = useState(0);
  const onScroll = () => { const r = row.current; if (!r) return; const w = r.firstElementChild.offsetWidth + 12; setSlide(Math.round(r.scrollLeft / w)); };
  return (
    <section className="bento-sec" aria-label="Why homeowners choose VC Builder">
      <div className="bento">
        <div className="b-row1" ref={row} onScroll={onScroll}>
          <div className="tile photo" style={{ backgroundImage: "url(/img/windows.webp)", backgroundPosition: "68% center" }}>
            <div className="cap"><h3>{WHY[0][0]}</h3><p>{WHY[0][1]}</p></div>
          </div>
          <div className="tile photo b-bath" style={{ backgroundImage: `url(${U}Frame-1309.webp)` }}>
            <div className="cap"><h3>Home Remodeling</h3></div>
          </div>
          <div className="tile photo" style={{ backgroundImage: "url(/img/estimate.webp)", backgroundPosition: "40% center" }}>
            <span className="chip" style={{ top: 22, left: 22 }}><Estimate />No Hidden Costs</span>
            <div className="cap"><h3>{WHY[2][0]}</h3><p>{WHY[2][1]}</p></div>
          </div>
        </div>
        <div className="b-swipe" aria-hidden="true">{[0, 1, 2].map((i) => <i key={i} className={slide === i ? "on" : ""} />)}</div>
        <div className="b-row2">
          <div className="b-col">
            <div className="tile t-brand">
              <img className="logo" src={U + "VC-Builder-Attachment.png"} alt="VC Builder Inc" />
              <div className="lic">
                <b>Licensed &amp; Insured</b>
                <span>California Contractor #972224</span>
                <img className="vet" src={U + "image-1-3.svg"} alt="Veteran owned business" />
              </div>
            </div>
            <div className="tile t-icons">
              <div><Icon name="windows" /><span>Windows</span></div>
              <div><Icon name="bath" /><span>Remodeling</span></div>
              <div><Icon name="siding" /><span>Exteriors</span></div>
              <div><Icon name="dryrot" /><span>Repairs</span></div>
            </div>
          </div>
          <div className="tile photo t-big" style={{ backgroundImage: "url(/img/exterior.webp)", backgroundPosition: "center 60%" }}>
            <span className="chip" style={{ top: 22, right: 22 }}><ShieldSm />Built to Last</span>
            <div className="inner">
              <h3>{WHY[3][0]}</h3>
              <p>{WHY[3][1]}</p>
              <button className="btn btn-red" onClick={est}>Get a Free Estimate <Arrow /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const CATS = ["All", "Siding", "Bathroom Remodel", "Kitchen Remodel"];
function Projects({ head = true }) {
  const [cat, setCat] = useState("All");
  const list = PROJECTS.filter((p) => cat === "All" || p[1] === cat);
  return (
    <section className="projects" id="projects">
      <div className="wrap wide">
        {head && <div className="proj-top">
          <div>
            <span className="label">Recent Projects</span>
            <h2 className="hh-h2">Discover Our Work</h2>
          </div>
          <p>Explore completed window installations, kitchen and bathroom remodels, siding upgrades, and exterior repairs handled by VC Builder.</p>
        </div>}
        <div className={`tabs ${head ? "" : "tabs-top"}`} role="tablist" aria-label="Filter projects">
          {CATS.map((c) => <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? "on" : ""} onClick={(e) => { setCat(c); e.currentTarget.closest(".projects").querySelector(".proj-grid").scrollTo({ left: 0 }); }}>{c === "All" ? "All Projects" : c}</button>)}
        </div>
        <div className="proj-grid">
          {list.map(([t, type, d, img]) => (
            <article className="proj-card" key={t}>
              <div className="ph"><img src={U + img} alt={t} loading="lazy" /><span className="tag">{type}</span></div>
              <div className="body"><h3>{t}</h3><p>{d}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const ref = useRef(null);
  const [prog, setProg] = useState({ p: 0, active: -1 });
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const mq = window.matchMedia("(max-width:700px)");
    let raf = 0;
    const calc = () => {
      raf = 0;
      if (!mq.matches) return;
      const r = el.getBoundingClientRect();
      const mid = window.innerHeight * 0.6;
      const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
      const nums = [...el.querySelectorAll(".num")].map((n) => n.getBoundingClientRect().top + n.offsetHeight / 2 - r.top);
      const fillPx = p * r.height;
      setProg({ p, active: nums.filter((y) => y <= fillPx).length - 1 });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <section className="process">
      <div className="wrap wide">
        <h2 className="label">Process</h2>
        <h2 className="big">How We Work</h2>
        <p className="sub">We make every project clear, organized, and stress-free from consultation to final walkthrough.</p>
        <div className="steps" ref={ref} style={{ "--p": prog.p }}>
          <span className="steps-line" aria-hidden="true"><i /></span>
          {STEPS.map(([n, img, rows, t, d], k) => (
            <div className={`step ${k <= prog.active ? "reached" : ""}`} key={n}>
              <span className="num">{n}</span>
              <div className="step-img" style={{ backgroundImage: `url(${U + img})` }}>
                <div className="chk">
                  <div className="t">STEP {n}</div>
                  {rows.map(([r, done]) => (
                    <div className="row" key={r}>{r}{done ? <span className="ok"><Tick /></span> : <span className="wip"><Spin /></span>}</div>
                  ))}
                </div>
              </div>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


/* Paste real reviews here (copy from Google/Yelp). Leave empty to show platform cards.
   Example: ["Maria G.", "Folsom", "Google", 5, "Review text..."] */
const REVIEWS = [];
// Ratings checked on each public profile, Dec 14 2026. Update when they change.
const PLATFORMS = [
  ["Google", "google", "https://share.google/caiqk32CftFehVIKj", 46, "5.0", "3 reviews"],
  ["Yelp", "yelp", "https://www.yelp.com/biz/vc-builder-citrus-heights-2", 52, "4.8", "26 reviews"],
  ["Facebook", "facebook", "https://www.facebook.com/vcbuilderinc/", 46, "5.0", "3 reviews"],
  ["HomeAdvisor", "homeadvisor", "https://www.homeadvisor.com/rated.VCBuilderInc.92107452.html", 28, "4.9", "4 reviews"],
  ["BBB", "bbb", "https://www.bbb.org/us/ca/citrus-heights/profile/general-contractor/vc-builder-inc-1156-90053490", 44, null, "Accredited since 2020"],
];
const Star = () => (<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.7L10 14.8l-5.1 2.7 1-5.7-4.1-4 5.7-.8z" /></svg>);
function ReviewSlider() {
  const track = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = () => { const t = track.current; if (!t) return; setEdge({ start: t.scrollLeft < 8, end: t.scrollLeft + t.clientWidth > t.scrollWidth - 8 }); };
  useEffect(() => { update(); window.addEventListener("resize", update); return () => window.removeEventListener("resize", update); }, []);
  const move = (dir) => { const t = track.current; const card = t.querySelector(".rv-card"); t.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: "smooth" }); };
  const onKey = (e) => { if (e.key === "ArrowRight") { e.preventDefault(); move(1); } if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); } };
  return (
    <div className="rv">
      <div className="rv-track" ref={track} onScroll={update} onKeyDown={onKey} tabIndex={0} aria-label="Customer reviews">
        {REVIEWS.length
          ? REVIEWS.map(([name, city, src, stars, text]) => (
              <figure className="rv-card" key={name + text.slice(0, 12)}>
                <div className="rv-stars" aria-label={`${stars} out of 5 stars`}>{Array.from({ length: stars }, (_, i) => <Star key={i} />)}</div>
                <blockquote>“{text}”</blockquote>
                <figcaption><b>{name}</b><span>{city} · via {src}</span></figcaption>
              </figure>
            ))
          : PLATFORMS.map(([n, f, href, h, score, count]) => (
              <a className="rv-card rv-plat" key={n} href={href} target="_blank" rel="noopener noreferrer">
                <img src={`/img/logos/${f}.webp`} alt={n} style={{ height: h }} loading="lazy" />
                <div className="rv-score">{score ? <><b>{score}</b><span className="rv-stars" aria-label={`${score} out of 5 stars`}>{[0, 1, 2, 3, 4].map((i) => <Star key={i} />)}</span></> : <b className="rv-acc">Accredited</b>}<span className="rv-count">{count}</span></div>
                <p>See what homeowners say about VC Builder on {n}.</p>
                <span className="rv-link">Read reviews on {n} <Arrow /></span>
              </a>
            ))}
      </div>
      <div className="rv-nav">
        <button onClick={() => move(-1)} disabled={edge.start} aria-label="Previous reviews"><Arrow /></button>
        <button onClick={() => move(1)} disabled={edge.end} aria-label="Next reviews"><Arrow /></button>
      </div>
    </div>
  );
}

function Reviews() {
  return (
    <section className="reviews">
      <div className="wrap">
        <h2 className="label">Client Reviews</h2>
        <h2 className="big">What Homeowners Say</h2>
        <p>We take pride in delivering quality work and dependable service. Here’s what clients appreciate about working with VC Builder.</p>
      </div>
      <div className="wrap wide"><ReviewSlider /></div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq">
      <div className="wrap wide faq-grid">
        <div>
          <h2 className="label">FAQs</h2>
          <h2 className="big">Frequently Asked Questions</h2>
          <p>Have questions about your window installation, remodeling, or exterior project? Here are answers to common homeowner questions.</p>
        </div>
        <div className="faq-list">
          {FAQS.map(([q, ans], k) => (
            <div className="faq-item" key={q}>
              <button className="faq-q" aria-expanded={open === k} onClick={() => setOpen(open === k ? -1 : k)}>{q}<Chevron /></button>
              {open === k && <div className="faq-a">{ans}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const ReviewsFaq = () => (<><Reviews /><Faq /></>);

function Cta({ onEstimate }) {
  return (
    <section className="cta2">
      <div className="wrap">
        <h2>Start Your Home Improvement Project Today</h2>
        <p>From windows and siding to full kitchen and bathroom remodeling, VC Builder delivers reliable craftsmanship you can trust.</p>
        <button className="btn btn-red" onClick={onEstimate}>Get a Free Estimate <Arrow /></button>
      </div>
    </section>
  );
}

function Footer({ onEstimate }) {
  return (
    <footer className="ft">
      <div className="wrap wide">
        <div className="ft-top">
          <div className="ft-brand">
            <img className="ft-logo" src={U + "VC-Builder-Attachment.png"} alt="VC Builder Inc" />
            <p>Professional window installation, home remodeling, siding, dry rot repair, stucco, and painting services delivered with integrity and precision.</p>
          </div>
          <button className="btn btn-red" onClick={onEstimate}>Get a Free Estimate</button>
        </div>
        <div className="ft-grid">
          <div><h4>Our Services</h4><ul className="two">{FOOT_SERVICES.map((s) => <li key={s}><a href="/services">{s}</a></li>)}</ul></div>
          <div><h4>Quick Links</h4><ul>{FOOT_LINKS.slice(0, 5).map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul></div>
          <div className="ft-area">
            <h4>Service Areas</h4>
            <p>Proudly serving homeowners in Sacramento and surrounding communities.</p>
            <p className="ft-contact"><a href={TEL}>{PHONE}</a><br /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            <div className="ft-badges">
              <div className="ft-lic">Licensed &amp; Insured<b>CA Lic. #972224</b></div>
              <img className="vet" src={U + "image-1-3.svg"} alt="Veteran owned business" />
            </div>
          </div>
        </div>
        <div className="ft-bottom">
          <span>© {new Date().getFullYear()} VC Builder. All Rights Reserved.</span>
          <nav><a href="/privacy-policy">Privacy Policy</a><span>Website Designed by Foreign Media</span></nav>
        </div>
      </div>
    </footer>
  );
}

const FORM_SERVICES = [
  ["windows", "Windows & Doors"], ["kitchen", "Kitchen Remodel"], ["bath", "Bathroom Remodel"], ["shower", "Shower Glass Doors"],
  ["siding", "Siding & Stucco"], ["dryrot", "Dry Rot Repair"], ["paint", "Painting"], ["trust3", "Something Else"],
];
const FORM_TIMES = ["As soon as possible", "Within 1–3 months", "3+ months out", "Just planning / getting prices"];
const STEP_TITLES = ["What do you need help with?", "When would you like to start?", "Tell us about the project", "Where should we send your estimate?"];

function EstimateForm({ prefill }) {
  const blank = { service: "", timeline: "", city: "", scope: "", name: "", phone: "", email: "" };
  const [v, setV] = useState(blank);
  const [step, setStep] = useState(0);
  const [state, setState] = useState("idle");
  const box = useRef(null);
  useEffect(() => {
    if (!prefill) return;
    const match = prefill.service && (FORM_SERVICES.find(([, l]) => prefill.service.toLowerCase().includes(l.split(" ")[0].toLowerCase())) || null);
    setV((x) => ({ ...x, service: match ? match[1] : prefill.service || x.service, city: prefill.city || x.city }));
    setStep(prefill.service ? 1 : 0);
    setState("idle");
  }, [prefill]);
  useEffect(() => { box.current?.querySelector("button.opt.on, input, textarea, button.opt")?.focus({ preventScroll: true }); }, [step]);
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });
  const pick = (k, val) => { setV({ ...v, [k]: val }); setTimeout(() => setStep((s) => s + 1), 160); };
  const submit = async (e) => {
    e.preventDefault();
    if (step < 3) { setStep(step + 1); return; }
    setState("sending");
    // TODO: connect to your form backend / GoHighLevel webhook, e.g.
    // await fetch("https://services.leadconnectorhq.com/hooks/XXXX", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
    await new Promise((r) => setTimeout(r, 700));
    setState("sent");
  };
  if (state === "sent") {
    return (
      <div className="ms ms-done" role="status">
        <span className="ms-check"><Tick /></span>
        <h3>Thanks{v.name ? `, ${v.name.split(" ")[0]}` : ""}! We got your request.</h3>
        <p>We’ll reach out to schedule your free estimate. Need us sooner? Call <a href={TEL}>{PHONE}</a>.</p>
        <button type="button" className="ms-link" onClick={() => { setV(blank); setStep(0); setState("idle"); }}>Start another request</button>
      </div>
    );
  }
  return (
    <form className="ms" onSubmit={submit} ref={box} noValidate={step < 3}>
      <div className="ms-top">
        <span>Step {step + 1} of 4</span>
        {step > 0 && <button type="button" className="ms-back" onClick={() => setStep(step - 1)}><Arrow /> Back</button>}
      </div>
      <div className="ms-bar"><i style={{ width: `${((step + 1) / 4) * 100}%` }} /></div>
      <h3 className="ms-q">{STEP_TITLES[step]}</h3>
      {step === 0 && (
        <div className="ms-grid">
          {FORM_SERVICES.map(([ic, l]) => (
            <button type="button" key={l} className={`opt ${v.service === l ? "on" : ""}`} onClick={() => pick("service", l)} aria-pressed={v.service === l}>
              <Icon name={ic} /><span>{l}</span>
            </button>
          ))}
        </div>
      )}
      {step === 1 && (
        <div className="ms-list">
          {FORM_TIMES.map((t) => (
            <button type="button" key={t} className={`opt row ${v.timeline === t ? "on" : ""}`} onClick={() => pick("timeline", t)} aria-pressed={v.timeline === t}>
              <span>{t}</span><Arrow />
            </button>
          ))}
        </div>
      )}
      {step === 2 && (
        <div className="ms-fields">
          <label>Project city<input placeholder="e.g. Folsom" value={v.city} onChange={set("city")} autoComplete="address-level2" /></label>
          <label>Project details <em>(optional)</em><textarea placeholder={`Tell us about your ${v.service ? v.service.toLowerCase() : "project"}…`} value={v.scope} onChange={set("scope")} /></label>
          <button className="submit">Continue <Arrow /></button>
        </div>
      )}
      {step === 3 && (
        <div className="ms-fields">
          <label>Full name<input required value={v.name} onChange={set("name")} autoComplete="name" /></label>
          <div className="ms-two">
            <label>Phone<input type="tel" required value={v.phone} onChange={set("phone")} autoComplete="tel" /></label>
            <label>Email<input type="email" required value={v.email} onChange={set("email")} autoComplete="email" /></label>
          </div>
          <button className="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Get My Free Estimate"}</button>
          <p className="ms-note">No spam. We only use this to contact you about your project.</p>
        </div>
      )}
      {(v.service || v.timeline) && step > 0 && (
        <p className="ms-sum">{[v.service, step > 1 && v.timeline].filter(Boolean).join(" · ")}</p>
      )}
    </form>
  );
}

function EstimatePopup({ open, onClose, prefill }) {
  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = open ? "hidden" : "";
    return () => window.removeEventListener("keydown", k);
  }, [open, onClose]);
  return (
    <div className={`pop ${open ? "open" : ""}`} role="dialog" aria-modal="true" aria-label="Get a free project estimate">
      <a className="pop-logo" href="/" onClick={onClose}><img src={U + "VC-Builder-Attachment.png"} alt="VC Builder Inc" /></a>
      <button className="pop-x" onClick={onClose} aria-label="Close">×</button>
      <div className="pop-inner">
        <div className="label">Submit Your Details</div>
        <h2>Get a Free Project Estimate</h2>
        <p className="sub">Tell us about your window, remodeling, or exterior project and we’ll get back to you with a clear, no-obligation estimate.</p>
        <EstimateForm prefill={prefill} />
      </div>
    </div>
  );
}

/* ================= INNER PAGES ================= */
const est = (service) => window.dispatchEvent(new CustomEvent("open-estimate", { detail: service ? { service } : null }));

function PageHero({ label, title, sub, img, cta = true }) {
  return (
    <section className="phero" style={img ? { backgroundImage: `linear-gradient(90deg,rgba(0,0,0,.78),rgba(0,0,0,.45) 45%,rgba(0,0,0,.15) 85%),url(${img})` } : undefined}>
      <div className="wrap wide phero-in">
        <span className="hero-badge">{label}</span>
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
        {cta && <div className="hero-actions"><button className="btn btn-red" onClick={() => est()}>Get a Free Estimate <Arrow /></button><a className="btn hero-secondary" href={TEL}>Call {PHONE}</a></div>}
      </div>
    </section>
  );
}

const VALUES = [
  ["trust1", "Integrity", "We believe construction services should be honest, transparent, and handled with accountability."],
  ["trust3", "Long-Term Value", "Our focus is delivering results that last — not quick fixes."],
  ["windows", "Quality Workmanship", "Every window installation, remodel, siding project, or repair is completed using proper techniques and durable materials."],
  ["trust2", "Clear Communication", "We keep homeowners informed throughout the project to ensure expectations are aligned."],
];
const WHY2 = [
  ["Professional Craftsmanship", "Every window installation, remodeling project, siding repair, and painting service is completed with attention to detail and proper techniques."],
  ["Clear & Transparent Estimates", "We provide detailed project scopes and straightforward pricing before work begins."],
  ["Reliable & Organized", "We stay on schedule, maintain clean work areas, and keep communication consistent."],
  ["Respect for Your Property", "We treat your home with care throughout every stage of the project."],
];

function WhyGrid() {
  return (
    <section className="why2">
      <div className="wrap wide">
        <span className="label">Why VC Builder</span>
        <h2 className="hh-h2">Why Homeowners Choose VC Builder for Construction &amp; Remodeling</h2>
        <div className="why2-grid">
          {WHY2.map(([t, d], i) => <div key={t}><span className="why2-n">0{i + 1}</span><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </div>
    </section>
  );
}

function AboutPage() {
  return (
    <>
      <PageHero label="About Us" title="About VC Builders | Sacramento General Contractor" sub="From window and door installation to full kitchen and bathroom remodeling, we focus on delivering dependable results homeowners can feel confident about." img="/img/exterior.webp" />
      <section className="pg-sec">
        <div className="wrap wide about-intro">
          <div className="about-media">
            <img src={U + "Rectangle-13-2.webp"} alt="Home exterior by VC Builder" loading="lazy" />
            <div className="about-badge"><b>Licensed &amp; Insured</b>CA Contractor #972224</div>
          </div>
          <div className="about-copy">
            <span className="label">About VC Builder</span>
            <h2 className="hh-h2" style={{ margin: "14px 0 22px" }}>Built on craftsmanship, guided by integrity, and committed to doing the job right.</h2>
            <p>At VC Builder, we are dedicated to delivering high-quality construction services with care, precision, and accountability.</p>
            <p>We work closely with homeowners to enhance and protect their properties through expert window and door installation, dry rot repair, siding, stucco, painting, and complete kitchen and bathroom remodeling — including professional shower glass door installation.</p>
            <p>Our approach is simple: communicate clearly, provide honest pricing, and complete every project with attention to detail and respect for your home.</p>
            <p>We believe quality workmanship should never be compromised. That commitment is what drives every project we take on.</p>
          </div>
        </div>
      </section>
      <div className="facts"><div className="wrap wide facts-row">{[["#972224", "CA contractor license"], ["7", "Core services"], ["Free", "Project estimates"], ["Veteran", "Owned business"]].map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div></div>
      <section className="pg-sec mission">
        <div className="wrap wide">
          <div className="mission-top">
            <div><span className="label">Our Values</span><h2 className="hh-h2" style={{ marginTop: 14 }}>Our Mission</h2></div>
            <p>Our mission is to treat every project with the same care and attention we would give our own home. We are committed to delivering quality workmanship, honest pricing, and dependable service that homeowners can trust.</p>
          </div>
          <div className="values">
            {VALUES.map(([ic, t, d]) => <div className="value" key={t}><span className="value-ic"><Icon name={ic} /></span><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>
      <Services onEstimate={() => est()} />
      <WhyGrid />
      <Faq />
      <Cta onEstimate={() => est()} />
    </>
  );
}

const SERVICE_DETAILS = [
  ["Window Installation", "Professional window installation services designed to improve energy efficiency, security, and curb appeal.", ["Removal of old windows", "Installation of energy-efficient windows", "Proper sealing and insulation", "Clean finishing and trim work"], "Request a Window Installation Estimate", "/img/windows.webp"],
  ["Door Installation", "Expert installation of exterior and interior doors to enhance security and functionality.", ["Door replacement and fitting", "Hardware installation", "Proper alignment and sealing", "Clean finishing"], "Get a Door Installation Quote", U + "Windows-Doors-Image-scaled.jpeg"],
  ["Kitchen Remodeling", "Complete kitchen remodeling services tailored to improve layout, functionality, and modern appeal.", ["Cabinet installation", "Countertop upgrades", "Lighting improvements", "Flooring updates"], "Start Your Kitchen Remodel", U + "Kitchen-Image-2-scaled.jpeg"],
  ["Bathroom Remodeling", "Professional bathroom renovations designed for comfort and efficiency.", ["Shower and tub upgrades", "Tile installation", "Fixture replacement", "Vanity updates"], "Request a Bathroom Remodeling Estimate", U + "Rectangle-13-5.webp"],
  ["Shower Glass Door Installation", "Custom shower glass installation for modern, clean, and durable bathroom finishes.", ["Frameless glass installation", "Sliding or hinged door systems", "Precision measurement and fitting"], "Request Shower Door Estimate", "/img/shower-glass.webp"],
  ["Siding & Stucco", "Exterior siding and stucco services designed to protect and enhance your home.", ["New siding installation", "Stucco application and repair", "Exterior finishing"], "Request an Exterior Service Quote", U + "Siding-Stock-Photo-scaled.jpeg"],
  ["Dry Rot Repair", "Thorough removal and structural repair services designed to restore damaged wood and protect your home from long-term structural issues.", ["Inspection and identification of dry rot damage", "Removal of affected wood and materials", "Structural repair and reinforcement", "Replacement with properly treated materials"], "Get a Dry Rot Repair Estimate", U + "Dry-Rot-Image-scaled.jpeg"],
  ["Interior & Exterior Painting", "Professional painting services that refresh, protect, and enhance the appearance of your home.", ["Interior wall and ceiling painting", "Exterior siding and trim painting", "Surface preparation and sanding", "Primer and protective coating application"], "Request a Painting Estimate", "/img/painting.webp"],
  ["ADA Compliant Bathrooms", "Safe, accessible bathroom upgrades designed to meet ADA standards and improve mobility, comfort, and independence for every user.", ["Mobile accessibility", "Curbless showers", "Wider doorways for wheelchair access", "Shower benches or built-in seating"], "Get an ADA Bathroom Quote", U + "Bathroom-Remodels-scaled.jpeg"],
];
// card-name -> detail-row anchor aliases (homepage cards link here)
const ALIAS = { "windows-and-doors-installation": "window-installation", "siding-and-stucco": "siding-and-stucco", "kitchen-remodeling": "kitchen-remodeling", "bathroom-remodeling": "bathroom-remodeling", "shower-glass-door-installation": "shower-glass-door-installation", "dry-rot-repair": "dry-rot-repair", "interior-and-exterior-painting": "interior-and-exterior-painting" };

function ServicesPage() {
  useEffect(() => {
    const h = window.location.hash.slice(1);
    const id = ALIAS[h] || h;
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start" }), 50);
  }, []);
  return (
    <>
      <PageHero label="Our Services" title="Professional Remodeling & Construction Services in Sacramento" sub="From window and door installation to full kitchen and bathroom remodeling, we focus on delivering dependable results homeowners can feel confident about." img="/img/windows.webp" />
      <nav className="chips" aria-label="Jump to a service"><div className="wrap wide">{SERVICE_DETAILS.map(([t]) => <a key={t} href={`#${slug(t)}`}>{t}</a>)}</div></nav>
      <section className="pg-sec">
        <div className="wrap wide">
          <div className="sd-head"><span className="label">Our Services</span><h2 className="hh-h2" style={{ marginTop: 14 }}>What We Specialize In</h2><p>We provide professional interior and exterior services designed to improve, protect, and upgrade your home with long-lasting results.</p></div>
          <div className="sd-list">
            {SERVICE_DETAILS.map(([t, d, inc, cta, img], i) => (
              <article className={`sd ${i % 2 ? "flip" : ""}`} id={slug(t)} key={t}>
                <div className="sd-img"><img src={img} alt={t} loading="lazy" /></div>
                <div className="sd-txt">
                  <span className="sd-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                  <h4>What’s Included</h4>
                  <ul>{inc.map((x) => <li key={x}><span><Tick /></span>{x}</li>)}</ul>
                  <button className="btn btn-red" onClick={() => est(t)}>{cta} <Arrow /></button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <WhyGrid />
      <Faq />
      <Cta onEstimate={() => est()} />
    </>
  );
}

function ProjectsPage() {
  return (
    <>
      <PageHero label="Recently Completed Projects" title="Recently Completed Projects by VC Builders" sub="Take a look at our latest completed projects across Sacramento and surrounding areas, built with quality craftsmanship and attention to detail." img={U + "Kitchen-Image-3-scaled.jpeg"} />
      <Projects head={false} />
      <Faq />
      <Cta onEstimate={() => est()} />
    </>
  );
}

function ContactPage() {
  const INFO = [
    ["Service Area", "Serving Sacramento and surrounding areas", null],
    ["Email Us", EMAIL, `mailto:${EMAIL}`],
    ["Phone", PHONE, TEL],
    ["Business Hours", "Monday – Friday: 8:00 AM – 5:00 PM", null],
  ];
  return (
    <>
      <PageHero label="Contact VC Builder" title="Request a Free Estimate" sub="Tell us about your window, remodeling, or exterior project and we’ll get back to you with a clear, no-obligation estimate." img="/img/estimate.webp" cta={false} />
      <section className="pg-sec contact">
        <div className="wrap wide contact-grid">
          <div className="contact-info">
            <span className="label">Get In Touch</span>
            <h2 className="hh-h2" style={{ margin: "14px 0 28px" }}>Let’s talk about your project.</h2>
            {INFO.map(([t, v, href]) => <div className="ci" key={t}><h3>{t}</h3>{href ? <a href={href}>{v}</a> : <p>{v}</p>}</div>)}
            <div className="ft-badges" style={{ marginTop: 24 }}>
              <div className="ft-lic">Licensed &amp; Insured<b>CA Lic. #972224</b></div>
              <img className="vet" src={U + "image-1-3.svg"} alt="Veteran owned business" />
            </div>
          </div>
          <div className="contact-form">
            <span className="label">Contact VC Builder</span>
            <h2>Tell Us About Your Project</h2>
            <EstimateForm />
          </div>
        </div>
      </section>
      <Faq />
      <Cta onEstimate={() => est()} />
    </>
  );
}

const PRIVACY = [
  ["1. Information We Collect", "When you submit a form or contact us through our website, we may collect:", ["Full Name", "Phone Number", "Email Address", "Project Address", "Service Requested", "Project Description", "Uploaded Photos (if provided)"], "We only collect information necessary to respond to inquiries and provide services."],
  ["2. How We Use Your Information", "We use the information you provide to:", ["Respond to inquiries", "Provide estimates", "Communicate about your project", "Schedule consultations", "Improve our services"], "We do not sell, trade, or rent your personal information to third parties."],
  ["3. Communication", "By submitting your contact information, you consent to being contacted by VC Builder via phone, email, or text message regarding your project inquiry. You may request to stop communications at any time."],
  ["4. Data Protection", "We take reasonable measures to protect your personal information from unauthorized access, misuse, or disclosure. However, no internet transmission is 100% secure, and we cannot guarantee absolute security."],
  ["5. Cookies & Website Data", "Our website may use basic cookies or tracking tools to improve user experience and website performance. This data does not identify you personally. You can disable cookies in your browser settings if preferred."],
  ["6. Third-Party Services", "We may use third-party tools (such as CRM systems or hosting providers) to manage inquiries and website functionality. These services are used solely to help us operate our business efficiently."],
  ["7. Links to Other Websites", "Our website may contain links to external sites. We are not responsible for the privacy practices of those websites."],
  ["8. Your Rights", "You may request access to, correction of, or deletion of your personal information by contacting us directly."],
  ["9. Contact Information", "If you have any questions about this Privacy Policy, please contact: VC Builder, Phone: 916-647-3128, Email: VCBleads@gmail.com"],
  ["10. Updates to This Policy", "We may update this Privacy Policy periodically. Changes will be posted on this page with an updated effective date."],
];
function PrivacyPage() {
  return (
    <>
      <PageHero label="Legal" title="Privacy Policy" cta={false} />
      <section className="pg-sec">
        <div className="wrap legal">
          <p className="legal-date">Effective Date: [Insert Date]</p>
          <p>VC Builder (“we,” “our,” or “us”) respects your privacy and is committed to protecting the personal information you provide when using our website. This Privacy Policy explains how we collect, use, and protect your information.</p>
          {PRIVACY.map(([h, p, list, after]) => (
            <div key={h}><h2>{h}</h2><p>{p}</p>{list && <ul>{list.map((x) => <li key={x}>{x}</li>)}</ul>}{after && <p>{after}</p>}</div>
          ))}
        </div>
      </section>
    </>
  );
}

function HomePage({ openPop }) {
  return (
    <>
      <Hero onEstimate={openPop} />
      <About />
      <Services onEstimate={openPop} />
      <WhyChoose />
      <Projects />
      <Process />
      <ReviewsFaq />
      <Cta onEstimate={openPop} />
    </>
  );
}

function App() {
  const [pop, setPop] = useState(false);
  const [prefill, setPrefill] = useState(null);
  const openPop = () => setPop(true);
  useEffect(() => {
    const f = (e) => { if (e.detail) setPrefill({ ...e.detail }); setPop(true); };
    window.addEventListener("open-estimate", f);
    return () => window.removeEventListener("open-estimate", f);
  }, []);
  return (
    <>
      <Header onEstimate={openPop} />
      <main className={PATH === "/" ? "" : "inner"}>
        {PATH === "/about" ? <AboutPage />
          : PATH === "/services" ? <ServicesPage />
          : PATH === "/projects" ? <ProjectsPage />
          : PATH === "/contact" ? <ContactPage />
          : PATH === "/privacy-policy" ? <PrivacyPage />
          : <HomePage openPop={openPop} />}
      </main>
      <Footer onEstimate={openPop} />
      <EstimatePopup open={pop} onClose={() => setPop(false)} prefill={prefill} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
