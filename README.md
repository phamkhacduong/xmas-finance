# 🎄 Secret Santa Kahoot (Noel Gift Exchange)

Bộ web tĩnh gồm 4 file để upload lên **GitHub Pages**:
- `index.html`: Chọn vai trò (MC / Người chơi)
- `host.html`: Màn hình MC (tạo mã phòng + QR, cấu hình tên/ảnh/PIN, theo dõi live)
- `player.html`: Màn hình điện thoại/PC cho người chơi chọn đúng tên + PIN và tự bấm quay
- `shared.js`: Cấu hình Firebase Realtime Database, thuật toán hoán vị không trùng chính mình, nhạc Noel & tuyết rơi

## Bật chế độ Realtime đa thiết bị (kiểu Kahoot thật)
1. Vào [Firebase Console](https://console.firebase.google.com/) → tạo project miễn phí.
2. Tạo **Realtime Database** (bật Test mode tạm thời cho buổi tiệc).
3. Copy `firebaseConfig` dán vào `window.NOEL_FIREBASE_CONFIG` trong `shared.js`.
4. Upload cả 4 file lên GitHub repo và bật **Settings → Pages → main / (root)**.
