"use client";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export function PropertyFilters() {
  return (
    <div className="grid gap-3 rounded-2xl border border-stone/40 bg-warm p-4 md:grid-cols-5">
      <Select>
        <option>Finalidade</option>
        <option>Venda</option>
        <option>Aluguel</option>
      </Select>
      <Input placeholder="Cidade" />
      <Input placeholder="Bairro" />
      <Input placeholder="Preço até" />
      <Input placeholder="Quartos" />
    </div>
  );
}