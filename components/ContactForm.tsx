"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/Icons";

const TOPICS = [
  "Pengajuan Surat & Administrasi",
  "Informasi Kependudukan (KTP/KK)",
  "Pengaduan Infrastruktur",
  "Aspirasi & Usulan Program",
  "Pertanyaan Umum / Kunjungan",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setPhone("");
    setTopic(TOPICS[0]);
    setMessage("");
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="rounded-lg border border-primary/25 bg-mint-soft p-8 text-center">
        <span className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-on-primary">
          <Icon name="checkCircle" size={24} />
        </span>
        <h3 className="font-headline text-headline-sm text-on-primary-container">
          Pesan Anda Siap Ditindaklanjuti
        </h3>
        <p className="mx-auto mt-2 max-w-md font-body text-body-md text-on-surface-variant">
          Terima kasih, <strong className="text-on-surface">{name}</strong>. Pesan
          terkait <strong>{topic}</strong> telah tercatat secara lokal pada simulasi
          formulir ini. Hubungkan endpoint backend untuk pengiriman otomatis.
        </p>
        <div className="mt-6 flex justify-center">
          <button type="button" onClick={handleReset} className="btn-secondary">
            Kirim Pesan Lainnya
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="block font-label text-label-lg text-on-surface"
          >
            Nama Lengkap <span className="text-error">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Adi Nugroho"
            className="input-civic"
          />
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="contact-phone"
            className="block font-label text-label-lg text-on-surface"
          >
            Nomor Telepon / WhatsApp <span className="text-error">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="0812xxxxxxxx"
            className="input-civic"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-topic"
          className="block font-label text-label-lg text-on-surface"
        >
          Kategori Keperluan
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="input-civic"
        >
          {TOPICS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block font-label text-label-lg text-on-surface"
        >
          Uraian Pesan / Pengajuan <span className="text-error">*</span>
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tuliskan pertanyaan, kebutuhan surat, atau laporan Anda secara jelas..."
          className="input-civic resize-y"
        />
      </div>

      <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
        <p className="font-label text-label-md text-outline">
          Formulir demo sisi klien · Respon resmi via loket &amp; kontak desa
        </p>
        <button type="submit" className="btn-primary w-full sm:w-auto">
          <Icon name="send" size={16} />
          <span>Kirim Pesan</span>
        </button>
      </div>
    </form>
  );
}
