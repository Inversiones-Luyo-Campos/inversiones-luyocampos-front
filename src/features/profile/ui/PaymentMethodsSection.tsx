export function PaymentMethodsSection() {
  return (
    <div>
      <div className="flex justify-between items-end mb-6 border-b border-outline-variant/20 pb-4">
        <h3 className="serif-display text-2xl text-on-surface">Métodos de Pago</h3>
        <button className="text-xs uppercase tracking-widest font-semibold text-on-primary-container hover:text-primary transition-colors">
          Añadir Tarjeta
        </button>
      </div>
      <div className="flex flex-col gap-4 font-body text-sm text-on-surface-variant">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-secondary text-[28px]">credit_card</span>
          <div>
            <p className="text-on-surface font-medium">Visa terminada en 4421</p>
            <p className="text-xs text-secondary/70">Expira 12/25</p>
          </div>
        </div>
      </div>
    </div>
  );
}
