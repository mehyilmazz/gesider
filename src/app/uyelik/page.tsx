"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { logoSrc, searchMembers } from "@/data/members";

export default function UyelikPage() {
  const [search, setSearch] = useState("");

  const filteredMembers = searchMembers(search);

  return (
    <>
      <section className="section-padding pt-24 lg:pt-28">
        <div className="container-custom">
          <div className="max-w-md mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
              <input
                type="text"
                placeholder={"Firma ad\u0131 veya sekt\u00f6r ile aray\u0131n..."}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-surface border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
              >
                <Card className="h-full p-4">
                  <div className="flex h-28 items-center justify-center rounded-xl bg-white p-2">
                    <Image
                      src={logoSrc(member.logo)}
                      alt=""
                      width={320}
                      height={160}
                      className="h-full w-auto object-contain"
                      unoptimized
                    />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-text-primary">{member.name}</h3>
                  <Badge variant="outline" className="mt-2">
                    {member.sector}
                  </Badge>
                </Card>
              </motion.div>
            ))}
            {filteredMembers.length === 0 && (
              <p className="col-span-full text-center text-sm text-text-muted">Aramanızla eşleşen üye bulunamadı.</p>
            )}
          </div>

          <div className="mx-auto mt-12 max-w-4xl rounded-xl border border-border bg-surface-elevated/20 px-6 py-4 text-center">
            <p className="text-sm text-text-secondary sm:text-base flex flex-wrap items-center justify-center gap-1.5">
              <span>Üyelik başvuruları ve kurumsal bilgi talepleri için</span>
              <Link
                href="/iletisim"
                className="font-medium text-primary transition-colors hover:text-primary-light"
              >
                İletişim
              </Link>
              <span>sayfası üzerinden bizimle iletişime geçebilirsiniz.</span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
