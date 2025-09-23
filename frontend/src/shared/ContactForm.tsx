import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useState } from "react";

const Schema = z.object({
  name: z.string().min(2, "Ad çok kısa"),
  email: z.string().email("Geçerli e-posta girin"),
  project: z.string().min(3, "Proje konusu girin"),
  budget: z.string().optional(),
  message: z.string().min(10, "Mesajı biraz açar mısın?"),
});

type FormData = z.infer<typeof Schema>;

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } =
    useForm<FormData>({ resolver: zodResolver(Schema) });

  const onSubmit = async (data: FormData) => {
    await axios.post("/api/contact", data).catch(() => {});
    setSent(true);
    reset();
  };

  if (sent) {
    return (
      <div className="rounded-xl border p-6 bg-green-50">
        Talebin alındı! En kısa sürede dönüş yapacağız.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label>Ad Soyad</Label>
          <Input {...register("name")} />
          {errors.name && <p className="text-red-600 text-sm">{errors.name.message}</p>}
        </div>
        <div>
          <Label>E-posta</Label>
          <Input type="email" {...register("email")} />
          {errors.email && <p className="text-red-600 text-sm">{errors.email.message}</p>}
        </div>
      </div>
      <div>
        <Label>Proje Başlığı</Label>
        <Input {...register("project")} />
        {errors.project && <p className="text-red-600 text-sm">{errors.project.message}</p>}
      </div>
      <div>
        <Label>Bütçe (opsiyonel)</Label>
        <Input placeholder="$, ₺" {...register("budget")} />
      </div>
      <div>
        <Label>Mesaj</Label>
        <Textarea rows={5} {...register("message")} />
        {errors.message && <p className="text-red-600 text-sm">{errors.message.message}</p>}
      </div>
      <Button type="submit" disabled={isSubmitting}>
        Gönder
      </Button>
    </form>
  );
}
