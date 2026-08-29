import React from 'react';
import DatePicker, { registerLocale } from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { es } from 'date-fns/locale/es';

registerLocale('es', es);

interface DateTimePickerProps {
  selected: string | null;
  onChange: (date: string) => void;
  placeholderText?: string;
  className?: string;
}

export const DateTimePicker: React.FC<DateTimePickerProps> = ({ 
  selected, 
  onChange, 
  placeholderText = "dd/mm/aaaa --:--",
  className = ""
}) => {
  return (
    <div className="relative w-full">
      <DatePicker
        selected={selected ? new Date(selected) : null}
        onChange={(date: Date | null) => onChange(date ? date.toISOString() : '')}
        showTimeSelect
        timeFormat="HH:mm"
        timeIntervals={15}
        timeCaption="Hora"
        dateFormat="dd/MM/yyyy HH:mm"
        locale="es"
        withPortal
        className={`w-full bg-surface-container-lowest border border-outline-variant p-3 pr-10 text-sm focus:outline-none focus:border-black ${className}`}
        placeholderText={placeholderText}
        wrapperClassName="w-full block"
        portalId="root"
      />
      <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-secondary pointer-events-none text-[20px]">
        calendar_month
      </span>
    </div>
  );
};
