(()=>{
const moist=[[-36.82, -37.44, -38.07, -38.71, -39.35, -40.0, -40.65, -41.31, -41.98, -42.64, -43.32, -44.0, -44.69, -45.38, -46.08, -46.79, -47.5, -48.22, -48.94, -49.67, -50.41, -51.15, -51.9, -52.66, -53.43, -54.2, -54.98, -55.77, -56.56, -57.37, -58.18, -59.0, -59.82, -60.66, -61.5, -62.36, -63.22, -64.09, -64.97, -65.86, -66.76, -67.67, -68.59, -69.52, -70.47, -71.42, -72.38, -73.36, -74.35, -75.35, -76.37, -77.4, -78.44, -79.49, -80.57, -81.65, -82.75, -83.87, -85.01, -86.16, -87.33, -88.52, -89.73, -90.96, -92.21, -93.48, -94.77, -96.09, -97.44, -98.81, -100.2, -101.63, -103.09, -104.58, -106.1, -107.66, -109.25, -110.89, -112.56, -114.28, -116.06, -117.88, -119.75, -121.69, -123.69, -125.76, -127.9, -130.13, -132.45, -134.86, -137.39, -140.04, -142.83, -145.77, -148.9, -152.24], [-31.8, -32.43, -33.06, -33.7, -34.35, -35.0, -35.66, -36.32, -36.99, -37.67, -38.35, -39.04, -39.73, -40.43, -41.14, -41.86, -42.58, -43.31, -44.04, -44.78, -45.53, -46.29, -47.05, -47.82, -48.6, -49.38, -50.18, -50.98, -51.79, -52.6, -53.43, -54.26, -55.11, -55.96, -56.82, -57.69, -58.57, -59.46, -60.36, -61.26, -62.18, -63.11, -64.05, -65.0, -65.97, -66.94, -67.93, -68.92, -69.93, -70.96, -71.99, -73.04, -74.11, -75.19, -76.28, -77.39, -78.52, -79.66, -80.82, -82.0, -83.2, -84.41, -85.65, -86.9, -88.18, -89.48, -90.8, -92.15, -93.53, -94.93, -96.35, -97.81, -99.3, -100.82, -102.38, -103.97, -105.6, -107.27, -108.99, -110.75, -112.56, -114.42, -116.34, -118.32, -120.36, -122.48, -124.67, -126.95, -129.31, -131.78, -134.37, -137.08, -139.93, -142.94, -146.14, -149.55], [-26.8, -27.43, -28.06, -28.7, -29.35, -30.0, -30.66, -31.32, -32.0, -32.67, -33.36, -34.05, -34.75, -35.45, -36.17, -36.89, -37.61, -38.35, -39.09, -39.84, -40.6, -41.36, -42.13, -42.91, -43.7, -44.5, -45.3, -46.12, -46.94, -47.77, -48.61, -49.46, -50.31, -51.18, -52.05, -52.94, -53.83, -54.74, -55.66, -56.58, -57.52, -58.47, -59.42, -60.39, -61.38, -62.37, -63.38, -64.39, -65.43, -66.47, -67.53, -68.6, -69.69, -70.79, -71.91, -73.04, -74.19, -75.36, -76.55, -77.75, -78.97, -80.22, -81.48, -82.76, -84.07, -85.4, -86.75, -88.13, -89.53, -90.96, -92.42, -93.91, -95.44, -96.99, -98.58, -100.21, -101.88, -103.59, -105.34, -107.14, -108.99, -110.89, -112.85, -114.88, -116.97, -119.13, -121.37, -123.69, -126.12, -128.64, -131.28, -134.05, -136.96, -140.04, -143.31, -146.8], [-21.84, -22.46, -23.08, -23.71, -24.35, -25.0, -25.65, -26.31, -26.98, -27.66, -28.34, -29.03, -29.73, -30.43, -31.15, -31.87, -32.59, -33.33, -34.08, -34.83, -35.59, -36.36, -37.14, -37.92, -38.72, -39.52, -40.33, -41.16, -41.99, -42.83, -43.68, -44.54, -45.4, -46.28, -47.17, -48.07, -48.98, -49.9, -50.83, -51.77, -52.73, -53.69, -54.67, -55.65, -56.66, -57.67, -58.69, -59.73, -60.79, -61.85, -62.93, -64.03, -65.14, -66.26, -67.4, -68.56, -69.74, -70.93, -72.14, -73.37, -74.62, -75.89, -77.18, -78.49, -79.83, -81.19, -82.57, -83.98, -85.41, -86.88, -88.37, -89.89, -91.45, -93.04, -94.67, -96.33, -98.03, -99.78, -101.57, -103.41, -105.3, -107.25, -109.26, -111.32, -113.46, -115.67, -117.96, -120.34, -122.82, -125.4, -128.1, -130.93, -133.91, -137.06, -140.4, -143.96], [-16.9, -17.51, -18.12, -18.74, -19.37, -20.0, -20.64, -21.29, -21.95, -22.61, -23.29, -23.97, -24.66, -25.36, -26.06, -26.78, -27.5, -28.23, -28.97, -29.72, -30.48, -31.25, -32.03, -32.82, -33.61, -34.42, -35.24, -36.06, -36.9, -37.74, -38.6, -39.46, -40.34, -41.23, -42.13, -43.04, -43.96, -44.89, -45.83, -46.79, -47.76, -48.74, -49.73, -50.73, -51.75, -52.78, -53.82, -54.88, -55.96, -57.04, -58.14, -59.26, -60.39, -61.54, -62.71, -63.89, -65.09, -66.31, -67.54, -68.8, -70.08, -71.38, -72.69, -74.04, -75.4, -76.79, -78.2, -79.64, -81.11, -82.61, -84.14, -85.69, -87.29, -88.91, -90.58, -92.28, -94.02, -95.81, -97.64, -99.52, -101.46, -103.45, -105.5, -107.62, -109.8, -112.06, -114.41, -116.84, -119.37, -122.01, -124.77, -127.67, -130.72, -133.94, -137.36, -141.0], [-12.01, -12.59, -13.18, -13.78, -14.39, -15.0, -15.62, -16.25, -16.89, -17.54, -18.19, -18.86, -19.53, -20.22, -20.91, -21.61, -22.32, -23.04, -23.77, -24.51, -25.26, -26.02, -26.79, -27.57, -28.36, -29.16, -29.97, -30.79, -31.63, -32.47, -33.33, -34.19, -35.07, -35.96, -36.87, -37.78, -38.71, -39.65, -40.6, -41.56, -42.54, -43.53, -44.54, -45.56, -46.59, -47.63, -48.69, -49.77, -50.86, -51.97, -53.09, -54.22, -55.38, -56.55, -57.74, -58.94, -60.17, -61.41, -62.68, -63.96, -65.27, -66.59, -67.94, -69.31, -70.71, -72.13, -73.57, -75.05, -76.55, -78.08, -79.64, -81.24, -82.87, -84.53, -86.24, -87.98, -89.76, -91.59, -93.47, -95.4, -97.38, -99.41, -101.51, -103.68, -105.92, -108.23, -110.63, -113.12, -115.72, -118.42, -121.25, -124.21, -127.33, -130.63, -134.13, -137.86], [-7.15, -7.7, -8.26, -8.83, -9.41, -10.0, -10.59, -11.2, -11.81, -12.43, -13.06, -13.7, -14.35, -15.01, -15.68, -16.35, -17.04, -17.74, -18.45, -19.17, -19.9, -20.64, -21.39, -22.15, -22.92, -23.71, -24.51, -25.32, -26.14, -26.97, -27.82, -28.68, -29.55, -30.44, -31.33, -32.25, -33.17, -34.11, -35.06, -36.03, -37.01, -38.01, -39.02, -40.04, -41.08, -42.14, -43.21, -44.3, -45.4, -46.53, -47.66, -48.82, -49.99, -51.18, -52.39, -53.62, -54.87, -56.14, -57.43, -58.74, -60.07, -61.43, -62.81, -64.21, -65.64, -67.09, -68.57, -70.08, -71.62, -73.19, -74.79, -76.42, -78.09, -79.8, -81.54, -83.33, -85.16, -87.03, -88.96, -90.93, -92.96, -95.05, -97.2, -99.42, -101.72, -104.09, -106.55, -109.1, -111.76, -114.53, -117.43, -120.47, -123.67, -127.05, -130.64, -134.46], [-2.32, -2.84, -3.37, -3.9, -4.45, -5.0, -5.56, -6.13, -6.71, -7.3, -7.89, -8.5, -9.11, -9.73, -10.37, -11.01, -11.67, -12.33, -13.01, -13.7, -14.39, -15.1, -15.83, -16.56, -17.3, -18.06, -18.83, -19.62, -20.41, -21.22, -22.05, -22.88, -23.74, -24.6, -25.48, -26.38, -27.29, -28.21, -29.16, -30.11, -31.09, -32.08, -33.08, -34.1, -35.14, -36.2, -37.28, -38.37, -39.48, -40.61, -41.76, -42.93, -44.11, -45.32, -46.55, -47.8, -49.07, -50.36, -51.67, -53.01, -54.37, -55.75, -57.16, -58.59, -60.05, -61.54, -63.06, -64.6, -66.18, -67.79, -69.43, -71.1, -72.82, -74.57, -76.36, -78.19, -80.07, -81.99, -83.97, -86.0, -88.08, -90.23, -92.44, -94.72, -97.07, -99.51, -102.04, -104.66, -107.39, -110.23, -113.21, -116.33, -119.62, -123.09, -126.77, -130.71], [2.5, 2.01, 1.52, 1.02, 0.51, 0.0, -0.52, -1.05, -1.59, -2.14, -2.69, -3.25, -3.83, -4.41, -5.0, -5.6, -6.22, -6.84, -7.47, -8.12, -8.77, -9.44, -10.12, -10.81, -11.51, -12.23, -12.96, -13.7, -14.45, -15.23, -16.01, -16.81, -17.62, -18.45, -19.3, -20.16, -21.04, -21.93, -22.85, -23.78, -24.72, -25.69, -26.67, -27.68, -28.7, -29.74, -30.8, -31.88, -32.99, -34.11, -35.26, -36.42, -37.61, -38.82, -40.06, -41.31, -42.6, -43.9, -45.23, -46.59, -47.97, -49.38, -50.81, -52.27, -53.77, -55.29, -56.84, -58.42, -60.04, -61.69, -63.37, -65.09, -66.85, -68.65, -70.49, -72.38, -74.31, -76.29, -78.32, -80.41, -82.55, -84.76, -87.04, -89.39, -91.81, -94.32, -96.92, -99.63, -102.44, -105.37, -108.43, -111.65, -115.03, -118.61, -122.4, -126.45], [7.3, 6.85, 6.4, 5.94, 5.47, 5.0, 4.52, 4.03, 3.54, 3.04, 2.52, 2.01, 1.48, 0.94, 0.4, -0.15, -0.72, -1.29, -1.87, -2.47, -3.07, -3.68, -4.31, -4.95, -5.6, -6.26, -6.93, -7.62, -8.32, -9.04, -9.76, -10.51, -11.27, -12.04, -12.83, -13.64, -14.46, -15.31, -16.17, -17.04, -17.94, -18.86, -19.8, -20.75, -21.73, -22.73, -23.76, -24.8, -25.87, -26.96, -28.08, -29.22, -30.39, -31.58, -32.8, -34.05, -35.32, -36.62, -37.95, -39.31, -40.7, -42.12, -43.57, -45.05, -46.56, -48.11, -49.69, -51.31, -52.96, -54.65, -56.38, -58.14, -59.95, -61.8, -63.7, -65.64, -67.63, -69.67, -71.77, -73.92, -76.14, -78.42, -80.77, -83.2, -85.7, -88.3, -90.99, -93.78, -96.68, -99.71, -102.88, -106.21, -109.7, -113.4, -117.32, -121.51], [12.1, 11.69, 11.28, 10.86, 10.43, 10.0, 9.56, 9.12, 8.66, 8.21, 7.74, 7.27, 6.79, 6.3, 5.81, 5.3, 4.79, 4.27, 3.74, 3.2, 2.66, 2.1, 1.53, 0.95, 0.37, -0.23, -0.85, -1.47, -2.1, -2.75, -3.41, -4.09, -4.78, -5.48, -6.2, -6.94, -7.69, -8.45, -9.24, -10.04, -10.87, -11.71, -12.57, -13.45, -14.36, -15.29, -16.24, -17.21, -18.21, -19.23, -20.29, -21.36, -22.47, -23.61, -24.77, -25.97, -27.2, -28.46, -29.75, -31.08, -32.44, -33.84, -35.27, -36.74, -38.25, -39.8, -41.39, -43.02, -44.69, -46.4, -48.16, -49.96, -51.81, -53.71, -55.66, -57.66, -59.71, -61.82, -63.98, -66.21, -68.51, -70.87, -73.31, -75.83, -78.43, -81.12, -83.91, -86.81, -89.83, -92.97, -96.27, -99.72, -103.35, -107.19, -111.27, -115.61], [16.92, 16.55, 16.17, 15.78, 15.39, 15.0, 14.6, 14.2, 13.78, 13.37, 12.95, 12.52, 12.08, 11.64, 11.19, 10.74, 10.28, 9.81, 9.33, 8.85, 8.35, 7.85, 7.34, 6.83, 6.3, 5.76, 5.22, 4.66, 4.09, 3.51, 2.92, 2.32, 1.71, 1.08, 0.44, -0.21, -0.88, -1.57, -2.26, -2.98, -3.71, -4.46, -5.23, -6.01, -6.82, -7.65, -8.5, -9.37, -10.26, -11.18, -12.13, -13.1, -14.1, -15.13, -16.19, -17.29, -18.41, -19.57, -20.77, -22.0, -23.28, -24.59, -25.95, -27.35, -28.79, -30.29, -31.83, -33.41, -35.05, -36.75, -38.49, -40.29, -42.15, -44.06, -46.04, -48.07, -50.17, -52.33, -54.56, -56.86, -59.24, -61.69, -64.22, -66.84, -69.55, -72.36, -75.27, -78.3, -81.45, -84.74, -88.18, -91.79, -95.59, -99.6, -103.86, -108.41], [21.76, 21.41, 21.07, 20.72, 20.36, 20.0, 19.64, 19.27, 18.89, 18.51, 18.13, 17.74, 17.35, 16.95, 16.54, 16.13, 15.71, 15.29, 14.86, 14.43, 13.98, 13.53, 13.08, 12.61, 12.14, 11.66, 11.18, 10.68, 10.18, 9.66, 9.14, 8.61, 8.06, 7.51, 6.95, 6.37, 5.78, 5.18, 4.57, 3.94, 3.31, 2.65, 1.98, 1.3, 0.59, -0.12, -0.86, -1.62, -2.39, -3.19, -4.01, -4.85, -5.72, -6.62, -7.54, -8.48, -9.46, -10.48, -11.52, -12.6, -13.72, -14.88, -16.08, -17.32, -18.61, -19.95, -21.34, -22.79, -24.3, -25.86, -27.49, -29.19, -30.95, -32.79, -34.7, -36.68, -38.75, -40.9, -43.14, -45.46, -47.88, -50.39, -53.0, -55.71, -58.52, -61.45, -64.5, -67.67, -70.98, -74.44, -78.06, -81.86, -85.86, -90.1, -94.59, -99.39], [26.62, 26.3, 25.98, 25.66, 25.33, 25.0, 24.67, 24.33, 23.98, 23.64, 23.29, 22.93, 22.57, 22.21, 21.84, 21.47, 21.09, 20.7, 20.32, 19.92, 19.52, 19.12, 18.7, 18.29, 17.86, 17.43, 17.0, 16.55, 16.1, 15.64, 15.18, 14.71, 14.22, 13.73, 13.23, 12.73, 12.21, 11.68, 11.14, 10.6, 10.04, 9.47, 8.88, 8.29, 7.68, 7.06, 6.42, 5.77, 5.1, 4.42, 3.72, 3.0, 2.26, 1.5, 0.72, -0.08, -0.91, -1.76, -2.64, -3.55, -4.48, -5.45, -6.46, -7.5, -8.58, -9.71, -10.87, -12.09, -13.36, -14.69, -16.07, -17.52, -19.04, -20.63, -22.31, -24.07, -25.93, -27.88, -29.94, -32.11, -34.39, -36.81, -39.35, -42.03, -44.85, -47.82, -50.94, -54.22, -57.67, -61.3, -65.12, -69.15, -73.4, -77.9, -82.68, -87.79], [31.5, 31.21, 30.91, 30.61, 30.31, 30.0, 29.69, 29.38, 29.06, 28.74, 28.42, 28.09, 27.76, 27.42, 27.09, 26.74, 26.4, 26.04, 25.69, 25.33, 24.96, 24.59, 24.22, 23.84, 23.45, 23.06, 22.67, 22.27, 21.86, 21.45, 21.03, 20.6, 20.17, 19.73, 19.28, 18.83, 18.37, 17.9, 17.42, 16.93, 16.44, 15.93, 15.42, 14.9, 14.36, 13.82, 13.26, 12.69, 12.11, 11.52, 10.92, 10.3, 9.66, 9.01, 8.35, 7.66, 6.96, 6.24, 5.5, 4.74, 3.96, 3.15, 2.31, 1.45, 0.56, -0.36, -1.31, -2.3, -3.33, -4.4, -5.52, -6.68, -7.9, -9.18, -10.51, -11.92, -13.41, -14.98, -16.64, -18.41, -20.29, -22.3, -24.44, -26.74, -29.22, -31.88, -34.75, -37.84, -41.17, -44.76, -48.61, -52.75, -57.19, -61.95, -67.06, -72.55], [36.41, 36.13, 35.85, 35.57, 35.29, 35.0, 34.71, 34.42, 34.12, 33.82, 33.52, 33.22, 32.91, 32.6, 32.28, 31.96, 31.64, 31.32, 30.99, 30.65, 30.31, 29.97, 29.63, 29.28, 28.92, 28.56, 28.2, 27.83, 27.46, 27.08, 26.69, 26.3, 25.91, 25.51, 25.1, 24.69, 24.27, 23.84, 23.41, 22.97, 22.52, 22.07, 21.61, 21.14, 20.66, 20.17, 19.68, 19.17, 18.66, 18.13, 17.59, 17.05, 16.49, 15.92, 15.34, 14.74, 14.13, 13.5, 12.87, 12.21, 11.54, 10.85, 10.14, 9.41, 8.65, 7.88, 7.08, 6.26, 5.41, 4.53, 3.61, 2.67, 1.68, 0.66, -0.41, -1.52, -2.69, -3.91, -5.2, -6.56, -7.99, -9.51, -11.13, -12.87, -14.73, -16.73, -18.91, -21.28, -23.88, -26.75, -29.93, -33.47, -37.44, -41.89, -46.89, -52.47], [41.33, 41.07, 40.81, 40.54, 40.27, 40.0, 39.73, 39.45, 39.17, 38.89, 38.6, 38.32, 38.03, 37.73, 37.43, 37.13, 36.83, 36.52, 36.22, 35.9, 35.58, 35.26, 34.94, 34.61, 34.28, 33.94, 33.6, 33.26, 32.91, 32.56, 32.2, 31.84, 31.47, 31.1, 30.72, 30.34, 29.95, 29.56, 29.16, 28.75, 28.34, 27.92, 27.5, 27.07, 26.63, 26.18, 25.73, 25.27, 24.8, 24.32, 23.83, 23.34, 22.83, 22.32, 21.79, 21.26, 20.71, 20.15, 19.58, 18.99, 18.4, 17.78, 17.16, 16.51, 15.85, 15.18, 14.48, 13.77, 13.03, 12.27, 11.49, 10.68, 9.85, 8.99, 8.09, 7.16, 6.2, 5.2, 4.15, 3.05, 1.91, 0.7, -0.56, -1.9, -3.32, -4.83, -6.45, -8.18, -10.05, -12.08, -14.31, -16.77, -19.52, -22.64, -26.21, -30.38]];
const canvas=$('chart'),c=canvas.getContext('2d'),buttons=[...document.querySelectorAll('.types button')],search=$('searchPlace'),lat=$('latitude'),lon=$('longitude'),run=$('cycles'),lead=$('lead'),msg=$('msg')
search.value='계룡';search.onfocus=()=>search.select()
let kind=1,places,selected='계룡',cacheKey='',fields,levels,high,serial=0,loaded=false,cur,choices=[],valid=false
const hours=[...Array.from({length:29},(_,i)=>i*3),...Array.from({length:26},(_,i)=>90+i*6)]
const stamp=h=>{let r=run.value;return new Date(Date.UTC(+r.slice(0,4),r.slice(4,6)-1,+r.slice(6,8),+r.slice(8)+9+h)).toISOString().slice(5,16).replace('-','/').replace('T',' ')}
async function get(url,bin=false){let res=await fetch(url,url==='point-runs.json'?{cache:'no-cache'}:undefined);if(!res.ok)throw Error(url);return bin?res.arrayBuffer():res.json()}
function clear(){$('soundbar').hidden=true;serial++;valid=false;$('pointSave').disabled=true;$('chartwrap').hidden=true;msg.textContent=''}
function choose(row){[selected,lat.value,lon.value]=row;search.value=selected;$('matches').replaceChildren();choices=[];generate()}
async function find(){
 let q=search.value.trim().replace(/\s/g,'');clear();selected='';choices=[];$('matches').replaceChildren()
 if(!q)return
 try{
 places??=get('places.json')
 let db=await places
 if(q!==search.value.trim().replace(/\s/g,''))return
 choices=db.filter(r=>r[0].replace(/\s/g,'').includes(q)).slice(0,50)
 if(!choices.length)msg.textContent='검색 결과가 없습니다. 지역 이름을 줄이거나 좌표를 입력하세요.'
 $('matches').replaceChildren(...choices.map(r=>{let b=document.createElement('button');b.type='button';b.textContent=r[0]+'  ·  '+r[1].toFixed(3)+', '+r[2].toFixed(3);b.onclick=()=>choose(r);return b}))
 }catch{places=null;msg.textContent='지역 목록을 불러올 수 없습니다. 좌표를 입력하세요.'}
}
search.oninput=find
lat.oninput=lon.oninput=()=>{search.value=selected='';choices=[];$('matches').replaceChildren();clear()}
$('location').onsubmit=e=>{e.preventDefault();if(search.value.trim()!==selected){if(choices.length===1||choices[0]?.[0]===search.value.trim()||choices[0]?.[0].replace(/특별자치시$|광역시$|특별시$/,'')===search.value.trim()||choices.filter(r=>r[0].split(' ').pop().startsWith(search.value.trim())).length===1&&choices[0][0].split(' ').pop().startsWith(search.value.trim()))choose(choices[0]);else msg.textContent='검색 목록에서 지역을 선택하세요.'}else generate()}
function setTime(){let old=lead.value;lead.replaceChildren(...hours.map(h=>new Option(stamp(h)+' KST  (+'+h+'h)',h)));lead.value=old||'0';soundBar.setup(hours.map(stamp),lead.selectedIndex)}
async function unpackTile(data){
 const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))
 const bytes=new Uint8Array(await new Response(stream).arrayBuffer())
 if(bytes.length%64)throw Error('Invalid GDPS tile')
 const n=bytes.length/64,plane=n*16,values=new Uint32Array(plane)
 for(let j=0;j<n;j++){
  let bits=0
  for(let i=0;i<16;i++){
   let k=j*16+i
   bits=(bits+ (bytes[k]|bytes[k+plane]<<8|bytes[k+plane*2]<<16|bytes[k+plane*3]<<24))>>>0
   values[i*n+j]=bits
  }
 }
 return values.buffer
}
async function generate(){
 clear()
 if(!run.value||!$('location').reportValidity())return
 if(search.value.trim()!==selected){msg.textContent='검색 목록에서 지역을 선택하세요.';return}
 let id=serial,i=Math.round(+lat.value/0.15)-212,j=Math.round(+lon.value/0.15)-800
 let key=run.value+'/'+i+'/'+j,dir='points-'+run.value+'/'
 msg.textContent='선택한 지점의 예보를 불러오는 중…'
 try{
 if(cacheKey!==key){
 let [meta,buf]=await Promise.all([get(dir+'meta.json'),get(dir+(i-i%4)+'-'+(j-j%4)+'.pack',true).then(unpackTile)])
 if(id!==serial)return
 if(meta.run!==run.value||buf.byteLength!==64*meta.rows.length)throw Error()
 let values=new Float32Array(buf),start=(i%4*4+j%4)*meta.rows.length
 let d={}
 meta.rows.forEach(([h,k],n)=>{(d[h]??={})[k]=values[start+n]})
 fields=d;levels=meta.levels;high=meta.high??[100,150,200];cacheKey=key
 }
 cur={name:selected||'입력 지점',lat:+lat.value,lon:+lon.value,glat:(i+212)*.15,glon:(j+800)*.15}
 draw()
 }catch(e){if(id===serial)msg.textContent='자료를 표시할 수 없습니다. 초기시각을 확인하고 다시 생성하세요.'}
}
function pick(k){$('soundbar').hidden=k!==3||!valid;kind=k;if(k!==3)range=k
 $('ranges').hidden=k===3
 $('chartwrap').scrollTo(0,0);canvas.style.width='100%'
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===k)))
 buttons.forEach((b,i)=>b.classList.toggle('on',i===k));$('soundingTime').hidden=k!==3;if(valid)draw();else if(loaded&&search.value.trim()===selected)generate()}
buttons.forEach((b,k)=>b.onclick=()=>pick(k))
function updateStamp(){
 const t=list.find(q=>q.run===run.value&&q.updated)?.updated
 $('updated').textContent=t?'갱신 '+t+' KST':'초기 '+run.selectedOptions[0].textContent
}
run.onchange=()=>{updateStamp();setTime();generate()}
function moveSound(i){lead.selectedIndex=i;soundBar.set(i);if(valid)draw();else generate()}
const soundBar=timebar('soundbar',moveSound)
lead.onchange=()=>{moveSound(lead.selectedIndex)}
let range=1,request=0
async function openPoint(tab){
 const token=++request
 seq++;activate(tab)
 document.body.classList.remove('wt','big','zoomed');document.body.classList.add('custom')
 $('full').textContent='크게 보기';$('finder').hidden=false
 $('updated').textContent='';$('ranges').hidden=tab===$('skew')
 $('soundingTime').hidden=tab!==$('skew')



 if(!loaded){
 try{let runs=await get('point-runs.json');if(token!==request||$('finder').hidden)return;if(!runs.length)throw Error()
 run.replaceChildren(...runs.map(r=>new Option(r.slice(0,4)+'.'+r.slice(4,6)+'.'+r.slice(6,8)+' '+r.slice(8)+'Z',r)));setTime();loaded=true}
 catch{msg.textContent='지점 자료 준비 중입니다. 잠시 후 다시 열어 주세요.';return}
 }
 updateStamp()
 pick(tab===$('skew')?3:range)
}
$('series').onclick=()=>openPoint($('series'))
$('skew').onclick=()=>openPoint($('skew'))
canvas.onclick=()=>{canvas.style.width=canvas.style.width==='235%'?'100%':'235%'}
$('pointSave').onclick=()=>{if(!valid)return;let a=document.createElement('a');a.download='GDPS_'+run.value+'_'+cur.name+'_'+cur.lat.toFixed(3)+'_'+cur.lon.toFixed(3)+'_'+(kind===3?'SkewT_'+lead.value:buttons[kind].textContent)+'.png';a.href=canvas.toDataURL();a.click()}
const blue='#123bb3',red='#cd1829',green='#008149',ink='#132a3f',gray='#b8c6c6'
function text(x,y,s,size=15,color=ink,align='left',weight=400){c.font=weight+' '+size+'px Arial, sans-serif';c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)}
function line(points,color=ink,w=1,dash=[]){c.beginPath();let first=true;for(let [x,y] of points){if(!isFinite(x+y)){first=true;continue}if(first)c.moveTo(x,y);else c.lineTo(x,y);first=false}c.setLineDash(dash);c.strokeStyle=color;c.lineWidth=w;c.stroke();c.setLineDash([])}
function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function at(h,k){return fields[h]?.[k]??NaN}
function profile(h){
 let ps=at(h,'Pressure_Sfc')/100
 let rows=[[ps,at(h,'AirTemp_AGL-2m')-273.15,at(h,'DewPoint_AGL-2m')-273.15,at(h,'WindU_AGL-10m'),at(h,'WindV_AGL-10m')]]
 for(let p of [...levels].reverse().concat(kind===3?[...high].reverse():[])){
 if(!Number.isFinite(at(h,'AirTemp_IsbL-'+String(p).padStart(4,'0'))))continue
 if(p>=ps)continue
 let f=k=>at(h,k+'_IsbL-'+String(p).padStart(4,'0')),t=f('AirTemp')-273.15
 rows.push([p,t,t-Math.max(0,f('DewPointDepression')),f('WindU'),f('WindV')])
 }
 return rows
}
const black='#111', scarlet='#e51519', ocean='#111ae2',grass='#05851b',brown='#966e35'
function font(x,y,s,n=14,col=black,align='left',bold=false,serif=false,max=2000,ang=0){
 c.save();c.translate(x,y);c.rotate(ang);c.fillStyle=col;c.textAlign=align;c.textBaseline='middle'
 c.font=(bold?'bold ':'')+n+'px '+(serif?'"Times New Roman",serif':'Arial,sans-serif')
 c.fillText(String(s),0,0,max);c.restore()
}
function box(x,y,w,h,col=black,l=1){c.strokeStyle=col;c.lineWidth=l;c.strokeRect(x,y,w,h)}
function date(h,local=true){
 let r=run.value,d=new Date(Date.UTC(+r.slice(0,4),r.slice(4,6)-1,+r.slice(6,8),+r.slice(8)+h+(local?9:0)))
 return d.toISOString().slice(11,13)+(local?'KST ':'UTC ')+d.toISOString().slice(8,10)+' '+('Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[d.getUTCMonth()])+' '+d.getUTCFullYear()
}
function draw(){
 const h=+lead.value,step=[1,3,6][kind],end=[48,84,240][kind]
 let loc=cur.name+'  '+cur.lat.toFixed(3)+'°N, '+cur.lon.toFixed(3)+'°E    →    GDPS '+cur.glat.toFixed(2)+'°N, '+cur.glon.toFixed(2)+'°E'
 let when=stamp(kind===3?h:0)+(kind===3?' (+'+h+'h)':' – '+stamp(end))+' KST'
 let w=[1360,904,1066,1280][kind],height=[1520,1280,1280,987][kind]
 canvas.width=w*2;canvas.height=height*2;c.scale(2,2);rect(0,0,w,height,'white')
 if(kind===3)skew(h);else meteogram(step,end,w)
 msg.textContent=loc+' · '+when+(kind===3?' · 진단값은 등압면 기반 추정 · — 미산출':kind?' · MUCAPE는 등압면 기반 추정':'')
 valid=true;$('soundbar').hidden=kind!==3;$('chartwrap').hidden=$('finder').hidden;$('pointSave').disabled=false
}
const es=t=>6.112*Math.exp(17.67*t/(t+243.5)),mix=(p,d)=>.622*es(d)/(p-es(d))
const inv=e=>243.5*Math.log(e/6.112)/(17.67-Math.log(e/6.112))
function parcel([p,t,d]){
 let a=t+273.15,b=Math.min(d,t)+273.15,L=1/(1/(b-56)+Math.log(a/b)/800)+56,l=p*(L/a)**3.5
 let r=mix(p,d),theta=a*(1000/(p-es(d)))**.2854*(a/L)**(.28*r)*Math.exp((3036/L-1.78)*r*(1+.448*r))
 function rate(p,t){let r=mix(p,t-273.15);return (287.05*t+2.5e6*r)/(1004+2.5e6**2*.622*r/(287.05*t*t))/p}
 let pp=l,v=L
 function temp(q){
 if(q>=l)return a*(q/p)**(1/3.5)-273.15
 if(q>pp){pp=l;v=L}
 while(pp-q>1e-6){let s=Math.max(-3,q-pp);v+=s*rate(pp+s/2,v+s/2*rate(pp,v));pp+=s}
 return v-273.15}
 return {l,L:L-273.15,temp,theta,r}
}
function energy(rows){
 let ar=parcel(rows[0]),cape=0,cin=0,lfc=NaN,el=NaN,neg=0
 function diff(p,t,d){let tp=ar.temp(p),r=p>ar.l?ar.r:mix(p,tp),tv=(a,b)=>(a+273.15)*(1+b/.622)/(1+b);return tv(tp,r)-tv(t,mix(p,d))}
 let prev=diff(...rows[0])
 for(let i=1;i<rows.length;i++){
 let [p,t,d]=rows[i-1],[q,u,e]=rows[i],n=Math.ceil((p-q)/5),dz=Math.log(p/q)/n
 for(let j=1;j<=n;j++){
 let f=j/n,b=p*Math.exp(-dz*j),v=diff(b,t+(u-t)*f,d+(e-d)*f),area=287.05*dz*(prev+v)/2
 if(b<=ar.l&&area>0){if(!isFinite(lfc)){lfc=b;cin=neg}cape+=area;el=NaN}
 else if(!isFinite(lfc))neg+=Math.min(0,area)
 else if(!isFinite(el))el=b
 prev=v
 }}
 return {cape,cin,lfc,el}
}
function pw(rows){let sum=0;for(let i=1;i<rows.length;i++){
 let [a,,b]=rows[i-1],[p,,d]=rows[i];sum+=(a-p)*50/9.80665*(mix(a,b)+mix(p,d))
 }return sum}
function wet(p,t,d){let a=d,b=t;for(let i=0;i<22;i++){let w=(a+b)/2;if(es(w)-.00066*(1+.00115*w)*p*(t-w)>es(d))b=w;else a=w}return (a+b)/2}
function flag(x,y,u,v,len=22,color=black,pivot=true){
 if(!isFinite(u+v))return
 c.save();c.translate(x,y);c.rotate(Math.atan2(v,-u));if(pivot)c.translate(-len*.5,0)
 let n=Math.round(Math.hypot(u,v)*1.943844/5)
 if(!n){c.beginPath();c.arc(pivot?len/2:0,0,2,0,7);c.strokeStyle=color;c.stroke();c.restore();return}
 line([[0,0],[len,0]],color,.95)
 let a=len
 while(n>=10){c.beginPath();c.moveTo(a,0);c.lineTo(a+3,9);c.lineTo(a-4,0);c.fillStyle=color;c.fill();a-=5;n-=10}
 while(n>=2){line([[a,0],[a+4,9]],color,.95);a-=3;n-=2}
 if(n)line([[a,0],[a+2,4.5]],color,.95);c.restore()
}
function spline(xs,vs){
 let delta=xs.slice(1).map((v,i)=>(vs[i+1]-vs[i])/(v-xs[i]))
 let m=xs.map((v,i)=>i===0?delta[0]:i===delta.length?delta[i-1]:delta[i]*delta[i-1]<=0?0:2/(1/delta[i]+1/delta[i-1]))
 let j=0
 return x=>{while(j<xs.length-2&&x>xs[j+1])j++
 let s=xs[j+1]-xs[j],a=(x-xs[j])/s,b=1-a
 return vs[j]*b*b*(1+2*a)+vs[j+1]*a*a*(3-2*a)+s*a*b*(b*m[j]-a*m[j+1])}
}
function fiveGapBands(){return true}
function gapFill(v){
 return v<=1?'#3ec048':v<=2?'#76d677':v<=3?'#aee8ac':v<=4?'#dcf6da':null
}
function upperChart(up,X,Y,left,right,top,bottom,short){
 const bands=fiveGapBands(),cuts=bands?[1,2,3,4,8]:[2,4,8]
 let rows=up.map(h=>profile(h).slice(1).reverse()),nx=short?288:up.length*10,ny=188,dx=(right-left)/nx,dy=(bottom-top)/ny
 let sp=spline(up,up.map(h=>at(h,'Pressure_Sfc')/100))
 let pressure=Array.from({length:nx+1},(_,i)=>sp(i*up.at(-1)/nx))
 c.save();c.beginPath();c.rect(left,top,right-left,bottom-top);c.clip()
 for(let m of [2,1]){
 let interpolators=levels.map(p=>spline(up,rows.map(a=>{let r=a.find(b=>b[0]===p)||a.at(-1);return m===1?r[1]:r[1]-r[2]})))
 let last=[],labels=[],gapCand={}
 for(let i=0;i<=nx;i++){
 let x=left+i*dx,f=spline(levels,interpolators.map(g=>g(i*up.at(-1)/nx))),now=[]
 for(let j=0;j<=ny;j++){
 let p=250+750*j/ny,y=top+j*dy,v=f(p);now.push(v)
 if(!i||!j||p>pressure[i])continue
 let z=[last[j-1],now[j-1],v,last[j]],min=Math.min(...z),max=Math.max(...z)
 if(m===2&&bands){
 const shade=gapFill((z[0]+z[1]+z[2]+z[3])/4)
 if(shade)rect(x-dx,y-dy,dx+.3,dy+.3,shade)
 }
 if(m===2&&(bands?v<=4:v<4)){
 const hc=bands?'#1fa826':'#39a53c'
 if(j%2===0)line([[x-dx,y],[x,y]],hc,.7)
 if((bands?v<=2:v<2)&&i%2===0)line([[x,y-dy],[x,y]],hc,.7)}
 if(min===max)continue
 for(let k of m===2?cuts:[2*Math.ceil(min/2),2*Math.ceil(min/2)+2]){
 if(k<min||k>max)continue
 let pos=[[x-dx,y-dy],[x,y-dy],[x,y],[x-dx,y]],pts=[]
 for(let a=0;a<4;a++){let b=(a+1)%4;if((z[a]<k)===(z[b]<k))continue
 let w=(k-z[a])/(z[b]-z[a]);pts.push(pos[a].map((v,l)=>v+w*(pos[b][l]-v)))}
 let col=m===1?'#dd2424':bands?({1:'#006012',2:'#007c15',3:'#24962c',4:'#009600',8:'#44ad42'}[k]):k===8?'#5cbe47':'#068723'
 let lw=m===1?1:bands?({1:1.0,2:1.3,3:.75,4:2.0,8:.85}[k]):k===8?.85:1.5
 for(let a=1;a<pts.length;a+=2)line([pts[a-1],pts[a]],col,lw)
 if(pts.length&&y>top+12&&y<bottom-10){
  if(m===2&&bands){
   if(i%3===0)(gapCand[k]||=[]).push([x,y,col])
  }else if(i%Math.round(nx/4)===Math.round(nx*.09)&&k%4===0&&!labels.some(a=>Math.abs(a[0]-x)<30&&Math.abs(a[1]-y)<16)){
   labels.push([x,y,k,col])
  }
 }
 }}
 last=now
 }
 if(m===2&&bands){
  for(let k of [1,2,4,3,8]){
   let pts=gapCand[k];if(!pts||!pts.length)continue
   let added=0,limit=k<=2?4:3,step=Math.max(1,Math.floor(pts.length/12))
   for(let idx=Math.floor(pts.length/8);idx<pts.length&&added<limit;idx+=step){
    let [x,y,col]=pts[idx]
    if(labels.some(a=>(a[2]===k?Math.abs(a[0]-x)<95&&Math.abs(a[1]-y)<45:Math.abs(a[0]-x)<22&&Math.abs(a[1]-y)<14)))continue
    labels.push([x,y,k,col]);added++
   }
   if(!added){let [x,y,col]=pts[Math.floor(pts.length/2)];labels.push([x,y,k,col])}
  }
 }
 for(let [x,y,v,col] of labels){if(m!==2)rect(x-10,y-6,20,12,'#ffffffd9');font(x,y,v,12,col,'center')}
 }
 for(let i=0;i<nx;i++)if(pressure[i]<1000)rect(left+i*dx,Y(pressure[i]),dx+.5,bottom-Y(pressure[i]),'#999')
 rows.forEach((a,i)=>a.forEach(([p,t,d,u,v])=>{if([250,300,400,500,600,700,800,850,925,950,1000].includes(p)&&(short||p!==250))flag(X(up[i]),Y(p),u,v,short?28:22)}))
 c.restore()
}
function meteogram(step,end,W){
 const short=step===1,L=[88,68,80][kind],R=[1272,860,W-L][kind],B=short?[[173,695],[730,829],[866,965],[1002,1077],[1114,1189],[1226,1327],[1364,1470]]:[[152,659],[675,774],[789,888],[904,1003],[1019,1118],[1134,1233]]
 let hs=Array.from({length:end/step+1},(_,i)=>i*step),up=hs.filter(h=>h%3===0),X=h=>L+(R-L)*h/end,Y=p=>B[0][0]+(p-250)*(B[0][1]-B[0][0])/750
 let a=short?65:step===3?55:L,b=short?1295:step===3?869:R,y=short?47:34
 font(W/2,short?24:15,'FORECAST METEOGRAM',short?34:30,black,'center',true,true)
 rect(a,y,b-a,short?88:81,'#ffffe6');box(a,y,b-a,short?88:81,black,1.6)
 let baseline=short?66:51
 if(!short)font(a+10,baseline,step===3?'POINT':'STATION',22)
 font(short?82:step===3?205:290,baseline,cur.name,22,ocean,'left',true,false,short?730:330)
 font(b-12,baseline,'ECCC GDPS (0.15°)   '+end+' h',20,ocean,'right')
 font(a+12,baseline+29,'Issued at '+date(0,false),short?22:18,scarlet)
 font(b-12,baseline+29,'Valid : '+date(0)+' - '+date(end),short?22:17,scarlet,'right')
 font(a+12,baseline+52,'POSITION := Point ('+cur.lat.toFixed(3)+', '+cur.lon.toFixed(3)+'), Grid ('+cur.glat.toFixed(2)+', '+cur.glon.toFixed(2)+')',17,black,'left',true,true)
 font(b-12,baseline+52,short?'지상 1시간  /  상층 3시간':step+'-hourly',15,black,'right')
 const tick=short?3:step===3?2:4
 B.forEach(([t,d],i)=>{
 hs.forEach((h,j)=>{let x=X(h)
 line([[x,t],[x,d]],j%tick?'#bde2bf':'#9cce9e',.78,[5,4])
 if(!i&&j%tick===0){let s=stamp(h).slice(3,8).replace(' ','')
 for(let yy of [t-12,B.at(-1)[1]+14])font(x,yy,s,short?16:14,black,'center')}})
 if(i)for(let n=1;n<4;n++)line([[L,t+(d-t)*n/4],[R,t+(d-t)*n/4]],'#a6d8ac',.85,[5,4])
 })
 for(let p of [250,300,400,500,600,700,800,850,900,925,950,1000]){
 line([[L,Y(p)],[R,Y(p)]],'#a6cea8',.9,[5,4])
 font(L-7,Y(p),p,13,ocean,'right');font(R+7,Y(p),p,13,ocean)}
 upperChart(up,X,Y,L,R,...B[0],short)
 function title(i,l,r='',rc='#9e2121'){
 let [t,d]=B[i],cy=(t+d)/2
 if(short&&i){font(L,t-16,l,15,i===4?'#cb6400':ocean,'left',true);font(L+Math.max(230,l.length*13),t-16,r,15,grass,'left',true);return}
 font(short?28:12,cy,l,short?14:12,black,'center',false,false,d-t+10,-Math.PI/2)
 font(short?1340:27,cy,r,short?14:11,rc,'center',false,false,d-t+10,-Math.PI/2)}
 if(fiveGapBands())title(0,'Pressure(hPa:B), Temp(C:R), Wind(kts), T-Td (G)','T-Td ≤ 4: Shade (1–4°C),  4: Bold,  8: Line',grass)
 else title(0,'Pressure(hPa:B), Temp(C:R), Wind(kts), T-Td < 4(C:G)','T-Td < 2: Grid,  2–4: Stripe,  4–8: Line',short?grass:black)
 const arr=k=>hs.map(h=>at(h,k)),temp=arr('AirTemp_AGL-2m').map(v=>v-273.15),dew=arr('DewPoint_AGL-2m').map(v=>v-273.15),msl=arr('Pressure_MSL').map(v=>v/100),gust=arr('WindGust_AGL-10m')
 let rain=arr('Precip-Accum'+step+'h_Sfc'),snow=arr('Snow-Accum'+step+'h_Sfc'),tot=0,total=rain.map((v,i)=>i?tot+=v:0)
 let rh=short?arr('RelativeHumidity_AGL-2m'):temp.map((t,i)=>100*es(dew[i])/es(t))
 const max=(v,f=1)=>Math.max(1,Math.ceil(Math.max(...v.filter(Number.isFinite))*f))
 function axis(i,lo,hi,right=false,col=right?'#9d2424':short?ocean:black){
 let [t,d]=B[i],get=v=>d-(d-t)*(v-lo)/(hi-lo)
 for(let n=0;n<=4;n++){let v=lo+(hi-lo)*n/4; font(right?R+5:L-5,get(v),i===3||i===4&&short?v.toFixed(1):+v.toFixed(hi-lo<5?2:1),11,col,right?'left':'right')}
 return get
 }
 function curve(i,vals,fy,col=ocean,fill='',labels='',dec=1,every=1){
 let [t,d]=B[i],pts=vals.map((v,j)=>[X(hs[j]),fy(v)]).filter(r=>isFinite(r[1]))
 if(!pts.length){font((L+R)/2,(t+d)/2,'—',14,black,'center');return}
 if(fill){c.beginPath();c.moveTo(L,d);for(let pt of pts)c.lineTo(...pt);c.lineTo(R,d);c.closePath();c.fillStyle=fill;c.fill()}
 line(pts,col,1.7)
 vals.forEach((v,j)=>{if(!isFinite(v))return
 let x=X(hs[j]),yy=fy(v)
 c.beginPath();c.arc(x,yy,2.4,0,7);c.fillStyle=col===grass?'#e000c0':scarlet;c.fill()
 if(!labels||j%every||labels==='cape'&&!v)return
 let py=labels==='base'?d+(j%2&&!short?7:-6):yy+(yy<t+12?10:-9)
 font(j===0?x+9:j===vals.length-1?x-9:x,py,v.toFixed(dec),11,labels==='base'||labels==='temp'?black:'#952021','center')
 })}
 function bars(vals,fy,col,offset,width,base=null){
 vals.forEach((v,j)=>{if(!j||!(v>0))return;let b=base?base[j]:0;rect(X(hs[j])+offset-width/2,fy(b+v),width,fy(b)-fy(b+v),col);if(base)base[j]+=v})}
 title(1,short?'해면기압 (hPa)':'MSLP (hPa)',short?'상대습도 (%)':'RH (%)')
 let lo=Math.floor(Math.min(...msl)/3)*3
 curve(1,rh,axis(1,0,100,true),grass,'#fffac2','top',0)
 curve(1,msl,axis(1,lo,lo+Math.ceil((max(msl)-lo+1)/4)*4),ocean,'','base',1,short?2:1)
 if(short){
 title(2,'전운량 (%)','경계층 높이 (m)')
 let pbl=arr('PlanetaryBoundaryLayerHeight_Sfc')
 curve(2,pbl,axis(2,0,max(pbl,1.25),true),grass,'#dbf7c8','top',0,2)
 curve(2,arr('TotalCloudCover_Sfc'),axis(2,0,100))
 }else{
 title(2,'PW 250 (mm)','MUCAPE (J/kg)')
 let water=[],cape=[]
 for(let h of hs){let a=profile(h);water.push(pw(a))
 let idx=0;for(let j=1;j<a.length&&a[0][0]-a[j][0]<=300;j++)if(parcel(a[j]).theta>parcel(a[idx]).theta)idx=j
 cape.push(energy(a.slice(idx)).cape)}
 curve(2,cape,axis(2,0,Math.max(4,max(cape,1.25)),true),grass,'#c4f7cb','cape',0)
 curve(2,water,axis(2,0,Math.ceil(max(water)/4)*4),ocean,'','base')
 if(max(cape)===1&&cape.every(v=>v===0))font((L+R)/2,864,'MUCAPE = 0 J/kg',12,'#942626','center')
 }
 title(3,short?'1시간 강수량 (mm)':step+'h precip (mm)',short?'비 (청색)   눈 (주황)   어는 비 (자홍)   얼음싸라기 (보라)      누적강수량 (mm)':'Total (mm)')
 const wetMask=rain.map(v=>v>=.1),peak=v=>Math.max(1,Math.ceil(10*v*1.35/4))*.4
 const rainTop=peak(Math.max(tot,...rain.slice(1))),ry=axis(3,0,rainTop),ty=axis(3,0,rainTop,true)
 const mid=j=>X(hs[j])
 rain.forEach((v,j)=>{
  if(j>0&&Number.isFinite(v)&&v>=Math.fround(.01)&&v<.1)
   font(mid(j),B[3][1]+7,'0.0',10,'#505b65','center',false,false,(R-L)*step/end-1)
 })
 if(tot<.1)font((L+R)/2,(B[3][0]+B[3][1])/2,tot===0?'No Rain':'No precipitation ≥ 0.1 mm',16,ocean,'center')
 else{
 if(short){
 let base=hs.map(()=>0)
 ;['Rain','Snow','FreezingRain','IcePellets'].forEach((k,j)=>bars(arr(k+'-Accum1h_Sfc').map((v,n)=>wetMask[n]?v:0),ry,['#1970d6','#ef8a0a','#bd238c','#7045ac'][j],0,18,base))
 }else{
 let cp=arr('ConvectivePrecip-Accum_Sfc');cp[0]=0
 const visible=vals=>vals.map((v,j)=>wetMask[j]&&v>=.1?v:0)
 bars(visible(snow),ry,'#ff9700',-5,5);bars(visible(cp.map((v,j)=>v-cp[j-1])),ry,'#24bfe6',5,5);bars(visible(rain),ry,'#6552c8',0,5)
 font(L+5,917,'■ SF',11,'#d37900');font(L+5,930,'■ CP',11,'#119cb5');font(L+5,943,'■ TP',11,'#6552c8')
 }
 const width=(R-L)*step/end-1
 line(total.map((v,j)=>[X(hs[j]),v>=.1?ty(v):NaN]),grass,1.8)
 total.forEach((v,j)=>{
 if(wetMask[j])font(mid(j),B[3][1]+7,rain[j].toFixed(1),10,black,'center',false,false,width)
 if(v>=.1&&(wetMask[j]||j===hs.length-1&&!wetMask[j-1])){
 let x=X(hs[j]),y=ty(v),base=y-(j%2||step!==6?9:18)
 c.beginPath();c.arc(x,y,2.3,0,7);c.fillStyle=scarlet;c.fill()
 rect(x-width/2,base-5,width,10,'#ffffffdc')
 font(x,base,v.toFixed(1),10,'#982424','center',false,false,width)
 }})}
 if(short){
 title(4,'적설 깊이 (cm)')
 const dep=arr('SnowDepth_Sfc').map(v=>100*v)
 const dy=axis(4,0,peak(Math.max(0,...dep.filter(Number.isFinite))),false,'#cb6400')
 if(dep.every(v=>v===0))font(680,1096,'적설 깊이 0 cm',16,'#cb6400','center')
 else dep.forEach((v,j)=>{
  if(!Number.isFinite(v)||v<=0)return
  const x=X(hs[j])
  rect(x-9,dy(v),18,dy(0)-dy(v),'#e07808')
  font(x,B[4][1]+7,v<.1-1e-7?'<0.1':v.toFixed(1),10,black,'center',false,false,(R-L)*step/end-1)
 })
 }
 let n=short?5:4,u=arr('WindU_AGL-10m'),v=arr('WindV_AGL-10m'),wind=u.map((a,j)=>Math.hypot(a,v[j])),hi=Math.max(max(gust,1.55),max(wind,1.7))
 title(n,short?'10m 풍속 (m/s)':'Sfc wind (m/s)',short?'돌풍 (m/s)    바람깃 (kt)':'Gust (m/s)')
 curve(n,gust,axis(n,0,hi,true),grass,'#fffbc7','top')
 curve(n,wind,axis(n,0,hi),ocean,'#abf2f5','base',1,short?2:1)
 hs.forEach((h,j)=>flag(X(h),B[n][0]+16,u[j],v[j],19))
 n++
 title(n,short?'기온 (°C)':'Temp (C)',short?'이슬점 (녹색)    습구온도 (보라)':'')
 lo=Math.floor(Math.min(...(short?dew:temp)))-2;hi=lo+4*Math.ceil((Math.max(...temp)+3-lo)/4)
 let tf=axis(n,lo,hi,false,ocean);axis(n,lo,hi,true,ocean)
 curve(n,temp,tf,ocean,'#ffe8c7','temp')
 if(short){
 curve(n,dew,tf,grass)
 line(hs.map((h,j)=>[X(h),tf(wet(at(h,'Pressure_Sfc')/100,temp[j],dew[j]))]),'#8848ab',1.6,[6,4])}
 for(let [t,d] of B)box(L,t,R-L,d-t,black,1.4)
 font((L+R)/2,B[n][1]+36,'Time ( KST )',21,black,'center',true,true)
 font(R,B[n][1]+33,'ECCC MSC Datamart',12,black,'right')
}
function skew(h){
 let rows=profile(h),s=rows[0],ps=s[0]
 const X=(t,p)=>775+8.78*t+.866*(940-Y(p)),Y=p=>940+310*Math.log(p/1000),lev=p=>rows.find(a=>a[0]===p)||[p,NaN,NaN,NaN,NaN],T=p=>lev(p)[1],D=p=>lev(p)[2]
 const label=(x,y,v,n=18,col=black,bold=false,align='left',serif=false,m=2000,rot=0)=>font(x,y,v,n,col,align,bold,serif,m,rot)
 box(1,1,1278,985,black,1.5)
 label(713,39,'Skew T - Log P DIAGRAM',43,black,true,'center',true)
 label(29,63,'ECCC (GDPS 0.15°)',27,brown,true);label(29,98,'MSC Datamart / Canada',25,brown,true)
 label(29,134,'Issued at '+date(0,false),22,ocean,true,'left',true)
 label(29,158,'Valid :   '+date(h),23,scarlet,true,'left',true)
 box(415,86,234,107);label(422,105,cur.name,22,ocean,true,'left',true,218)
 label(422,128,date(0,false)+' [+'+h+']',19,scarlet,true,'left',true,220)
 line([[415,144],[649,144]])
 label(422,158,'Site :    '+cur.lat.toFixed(3)+'N, '+cur.lon.toFixed(3)+'E',18,black,true,'left',true,218)
 label(422,179,'Model:  '+cur.glat.toFixed(2)+'N, '+cur.glon.toFixed(2)+'E',18,black,true,'left',true,218)
 let edge=[[295,956],[295,873],[412,801],[412,226],[1019,226],[1019,656],[1156,791],[1156,956],[295,956]]
 let pp=Array.from({length:96},(_,i)=>1050-i*10)
 function path(a,fill){c.beginPath();for(let [x,y] of a)c.lineTo(x,y);c.closePath();if(fill){c.fillStyle=fill;c.fill()}else c.clip()}
 c.save();path(edge)
 for(let n=-140;n<70;n+=10){
 if(n%20===0)path([[X(n,1050),956],[X(n,100),226],[X(n+10,100),226],[X(n+10,1050),956]],'#f0f1fc')
 line([[X(n,1050),Y(1050)],[X(n,100),Y(100)]],brown,n===0?1.4:.85)
 let x=X(n,1050),y=940+(775+8.78*n-412)/.866
 if(x>294&&x<1150)label(x+32,919,n,13,brown,true,'center',false,50,-.85)
 else if(y>270&&y<800)label(460,y-55,n,13,brown,true,'center',false,50,-.85)
 }
 function dry(n,p){return X((n+273.15)*(p/1000)**.2854-273.15,p)}
 for(let n=-60;n<190;n+=10)line(pp.map(p=>[dry(n,p),Y(p)]),'#ad8c50',n%20?.58:.9)
 for(let a of moist)line(pp.map((p,i)=>[X(a[i],p),Y(p)]),'#77c889',.83)
 for(let w of [.1,.2,.4,.6,1,2,3,5,8,12,16,20,28,36,50,64]){
 let pts=pp.filter(p=>p>=400).map(p=>[X(inv(p*w/(622+w)),p),Y(p)])
 line(pts,'#72be76',.68,[5,6]);label(pts[0][0]+17,926,w,12,grass)}
 for(let p of [100,150,200,250,300,400,500,700,850,925,1000]){
 let y=Y(p),x=p<=700?412:295,r=p<=400?1019:p===500?1087:1156
 line([[x,y],[r,y]],brown,.83)
 label(x+4,y,p,12,brown,true);label(r-4,y,p,12,brown,true,'right')}
 let ar=parcel(s),en=energy(rows),z=rows.map(([p],i)=>i?at(h,'GeopotentialHeight_IsbL-'+String(p).padStart(4,'0')):NaN)
 z[0]=z[1]-287.05*(273.15+(s[1]+rows[1][1])/2)/9.80665*Math.log(ps/rows[1][0])
 function ht(p){let j=rows.findIndex(r=>r[0]<=p);if(j<0||p>ps)return NaN;if(!j)return z[0]
 return z[j-1]+(z[j]-z[j-1])*Math.log(rows[j-1][0]/p)/Math.log(rows[j-1][0]/rows[j][0])}
 function cross(fun){
 for(let j=1;j<rows.length;j++){
 let a=rows[j-1],b=rows[j],u=fun(a),v=fun(b)
 if(u>=0&&v<=0&&u>v)return a[0]*(b[0]/a[0])**(u/(u-v))}
 return NaN}
 let cc=cross(([p,t])=>t-inv(p*ar.r/(.622+ar.r))),ct=inv(cc*ar.r/(.622+ar.r)),fl=cross(r=>r[1])
 let parcelPts=[]
 for(let p=ps;p>=rows.at(-1)[0];p-=3)parcelPts.push([X(ar.temp(p),p),Y(p)])
 line(parcelPts,black,1.5)
 line([[295,Y(ps)],[1156,Y(ps)]],'#5454df',1)
 for(let i of [1,2])line(rows.map(r=>[X(r[i],r[0]),Y(r[0])]),'#f20c20',i===1?2.15:1.95,i===1?[]:[8,5])
 if(isFinite(cc))label(X(ct,cc)+12,Y(cc)-5,'CCL',14,black,true)
 label(X(ar.L,ar.l)-8,Y(ar.l)-6,'LCL',14,black,true,'right')
 label(327,936,'P_sfc '+ps.toFixed(1),14,black,true)
 c.restore();line(edge,brown,1.6)
 for(let n=-60;n<190;n+=10){let x=dry(n,1050),u=dry(n,100)
 if(x>=360&&x<1120)label(x,968,n,14,brown,true,'center',false,45,.9)
 if(u>420&&u<870&&n%20===0)label(u,214,n,14,brown,true,'center',false,45,.9)}
 let speed=r=>Math.hypot(r[3],r[4]),imax=rows.reduce((m,r,i)=>i&&speed(r)>speed(rows[m])?i:m,1)
 line([[1216,226],[1216,956]],'#ff9494',.7)
 label(1216,179,'(knots)',17,black,false,'center')
 for(let j=1;j<rows.length;j++){
 let [p,t,d,u,v]=rows[j],y=Y(p)
 if(y<656)line([[1040,y],[1156,y]],'#bcac88',.68)
 flag(1216,y,u,v,31,'red',false)}
 label(1223,Y(rows[imax][0]),'M/W',13,scarlet,true)
 label(1114,583,'Height     1000 (gpm)',16,black,false,'center',false,220,Math.PI/2)
 for(let a=0;a<=17000;a+=200){let i=z.findIndex(v=>v>=a);if(i<=0)continue
 let f=(a-z[i-1])/(z[i]-z[i-1]),y=Y(rows[i-1][0])*(1-f)+Y(rows[i][0])*f
 line([[1156-(a%1000?5:11),y],[1156,y]],black,.65)
 if(a%1000===0)label(1160,y,a/1000,13)}
 rect(873,86,261,257,'white');box(873,86,261,257,brown,1.7)
 c.save();c.beginPath();c.rect(874,87,259,255);c.clip()
 let winds=rows.filter(r=>r[0]>=400),scale=Math.min(6,Math.min(...winds.map(r=>Math.min((r[3]<0?68:173)/Math.max(.1,Math.abs(r[3])),111/Math.max(.1,Math.abs(r[4]))))))
 for(let r=10;r*scale<230;r+=10){c.beginPath();c.arc(951,214,r*scale,0,7);c.strokeStyle=brown;c.lineWidth=.7;c.stroke()
 if(214-r*scale>90)label(948,214-r*scale,r,13,black,false,'right')}
 line([[873,214],[1134,214]],black,.7);line([[951,86],[951,343]],black,.7)
 let hod=winds.map(r=>[951+r[3]*scale,214-r[4]*scale])
 line(hod,scarlet,1.2);hod.forEach(([x,y],j)=>{rect(x-2,y-2,4,4,scarlet)
 if([400,500,700,850].includes(winds[j][0]))label(x+2,y+(j%2?9:-8),winds[j][0],11)})
 label(1127,98,'(m/sec)',16,black,false,'right');c.restore()
 label(165,214,'PREDICTION  ANALYSIS',19,black,true,'center')
 box(54,232,220,724);for(let y of [263,350,396,526,696,783,871])line([[54,y],[274,y]],black,.9)
 let dateStr=new Date(Date.UTC(+run.value.slice(0,4),run.value.slice(4,6)-1,+run.value.slice(6,8),+run.value.slice(8)+9+h)).toISOString().slice(0,13).replace(/[-T]/g,'.')
 label(59,248,dateStr+'KST',17,scarlet,true,'left',false,152);label(268,248,'[+'+h+']',16,black,true,'right')
 function fmt(v,n=0){return isFinite(v)?v.toFixed(n):'----'}
 function row(y,k,v){label(61,y,k,17,black,false,'left',false,130);label(266,y,v,17,scarlet,false,'right',false,90)}
 let r=isFinite(T(1000))?lev(1000):s
 label(61,277,r===s?'Surface Air-mass':'1000 hPa Air-mass',18)
 row(296,'Temp.',fmt(r[1],1)+' °C');row(317,'Humi.',fmt(100*es(r[2])/es(r[1]))+' %')
 row(338,'Wind.',String(Math.round((270-Math.atan2(r[4],r[3])*180/Math.PI)%360)).padStart(3,'0')+'/'+fmt(speed(r)*1.94384)+' KT')
 row(362,'FL (gpm)',fmt(ht(fl)));row(383,'850EQT (K)',fmt(parcel(lev(850)).theta))
 let lift=(a,b)=>T(b)-parcel(lev(a)).temp(b)
 ;[['T/P',NaN],['LCL',ht(ar.l)],['CCL',ht(cc)],['LFC',ht(en.lfc)],['HEL',ht(en.el)],['M/W',z[imax]]].forEach(([k,v],i)=>row(409+21*i,k+' (gpm)',fmt(v)))
 ;[['SSI (850-500)',lift(850,500)],['SSI (925-500)',lift(925,500)],['SSI (925-700)',lift(925,700)],['LI (SFC-500)',T(500)-ar.temp(500)],['LI (925-500)',lift(925,500)],['K-Index',T(850)-T(500)+D(850)-T(700)+D(700)],['TT-Index',T(850)+D(850)-2*T(500)],['CPTP',NaN]].forEach(([k,v],i)=>row(539+21*i,k,fmt(v,1)))
 row(709,'SRH (m²/s²)','----');row(730,'CAPE (J/kg)',fmt(en.cape));row(751,'CIN (J/kg)',fmt(en.cin));row(772,'TPW (mm)',fmt(pw(rows),1))
 let cloud=at(h,'TotalCloudCover_Sfc')
 row(796,'Cloud',isFinite(cloud)?(cloud>=95?'OVC':cloud>=55?'BKN':cloud>=25?'SCT':cloud>5?'FEW':'CLR'):'----')
 for(let [i,k] of ['Upper','Middle','Lower'].entries())row(817+21*i,k,'----')
 row(884,'THCKN (10-7)',fmt(ht(700)-ht(1000)))
 row(905,'CVT Temp.',fmt((ct+273.15)*(ps/cc)**.2854-273.15,1))
 row(926,'Max Temp.','----');row(947,'Min Temp.','----')
}
})()

