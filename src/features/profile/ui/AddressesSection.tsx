export function AddressesSection() {
  return (
    <div className="flex flex-col gap-12">
      <div>
        <div className="flex justify-between items-end mb-6 border-b border-outline-variant/20 pb-4">
          <h3 className="serif-display text-2xl text-on-surface">Direcciones</h3>
          <button className="text-xs uppercase tracking-widest font-semibold text-on-primary-container hover:text-primary transition-colors">
            Añadir Nueva
          </button>
        </div>
        <div className="flex flex-col gap-6 font-body text-sm text-on-surface-variant">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-on-surface font-semibold text-base">Casa Principal</span>
              <span className="bg-surface-container text-secondary text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full">
                Predeterminada
              </span>
            </div>
            <p className="font-body text-xs text-on-surface-variant uppercase tracking-widest leading-relaxed">
              Trujillo, La Libertad, Perú
            </p>
            <div className="flex gap-4 mt-3">
              <button className="text-xs uppercase tracking-widest font-semibold text-secondary hover:text-on-surface transition-colors">
                Editar
              </button>
              <button className="text-xs uppercase tracking-widest font-semibold text-error/80 hover:text-error transition-colors">
                Eliminar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
