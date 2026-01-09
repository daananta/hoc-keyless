"use client";

import { useWallet } from "@aptos-labs/wallet-adapter-react";
import { Header } from "@/components/Header";
import { TransferAPT } from "../components/TransferAPT";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const { connected } = useWallet();

  return (
    <>
      {/* 1. Giữ lại Header để có nút Connect */}
      <Header />

      <div className="flex items-center justify-center min-h-screen px-4 pb-24">
        <main className="flex flex-col gap-6 max-w-md w-full">
          
          {/* 2. Tiêu đề chào mừng */}
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight">Geomi Keyless</h1>
            <p className="text-muted-foreground mt-2">
              Ví Google không cần Private Key
            </p>
          </div>

          {/* 3. Logic hiển thị: Đã login thì hiện chức năng, chưa thì hiện thông báo */}
          {connected ? (
            <Card>
              <CardHeader>
                <CardTitle>Chuyển tiền test</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Giữ lại tính năng Transfer có sẵn */}
                <TransferAPT />
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-10">
                <p className="text-center mb-4">
                  Vui lòng đăng nhập bằng Google để tiếp tục
                </p>
                {/* Mũi tên chỉ lên nút Connect ở Header */}
                <div className="animate-bounce">👆</div>
              </CardContent>
            </Card>
          )}

          {/* ... Phần Card Transfer ở trên ... */}

          {/* Footer thêm vào ở đây */}
          <footer className="mt-10 text-center text-sm text-gray-500">
            <p>Built by <b>Geomi</b> | Learning Aptos Keyless</p>
            <p className="text-xs mt-1">Network: Aptos Devnet</p>
          </footer>

        </main>
      </div>
    </>
  );
}