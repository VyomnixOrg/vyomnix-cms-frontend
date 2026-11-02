"use client";

import { motion } from "@/common/components/motion";
import { Button } from "@/common/components/ui/button";
import { Home } from "lucide-react";

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8"
    >
      Motion works
      <Home className="h-6 w-6" />
      <Button>ShadCN</Button>
    </motion.div>
  );
}
