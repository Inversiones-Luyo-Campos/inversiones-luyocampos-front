import { useState } from 'react';
import { useGetProfileQuery, useUpdateProfileMutation } from '../../../entities/profile/api/profileApi';

export function PersonalDataSection() {
  const { data: profile, isLoading } = useGetProfileQuery();
  const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation();
  
  const [isEditing, setIsEditing] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  
  const handleEditClick = () => {
    if (profile) {
      const parts = profile.fullName.split(' ');
      setFirstName(parts[0] || '');
      setLastName(parts.slice(1).join(' ') || '');
      setPhone(profile.phone || '');
    }
    setPhoneError('');
    setIsEditing(true);
  };
  
  const handleCancelClick = () => {
    setPhoneError('');
    setIsEditing(false);
  };
  
  const handleSaveClick = async () => {
    if (!firstName.trim() || !lastName.trim() || !phone.trim()) {
      return;
    }
    
    const regexTelefonoPeru = /^9\d{8}$/;
    if (!regexTelefonoPeru.test(phone)) {
      setPhoneError('El celular debe tener 9 dígitos y empezar con 9');
      return;
    }
    
    setPhoneError('');
    
    try {
      await updateProfile({
        first_name: firstName,
        last_name: lastName,
        phone: phone,
      }).unwrap();
      setIsEditing(false);
    } catch  {
      // ignorar
    }
  };

  if (isLoading) {
    return <div className="animate-pulse h-32 bg-surface-container rounded-lg"></div>;
  }

  return (
    <div>
      <div className="flex justify-between items-end mb-6 border-b border-outline-variant/20 pb-4">
        <h3 className="serif-display text-2xl text-on-surface">Mis Datos</h3>
        {!isEditing ? (
          <button 
            onClick={handleEditClick}
            className="text-xs uppercase tracking-widest font-semibold text-on-primary-container hover:text-primary transition-colors"
          >
            Editar
          </button>
        ) : (
          <div className="flex gap-4">
            <button 
              onClick={handleCancelClick}
              className="text-xs uppercase tracking-widest font-semibold text-secondary hover:text-on-surface transition-colors"
            >
              Cancelar
            </button>
            <button 
              onClick={handleSaveClick}
              disabled={isUpdating}
              className="text-xs uppercase tracking-widest font-semibold text-on-primary-container hover:text-primary transition-colors disabled:opacity-50"
            >
              {isUpdating ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        )}
      </div>
      
      {!isEditing ? (
        <div className="flex flex-col gap-4 font-body text-sm text-on-surface-variant">
          <div className="grid grid-cols-3">
            <span className="font-medium text-on-surface">Nombre</span>
            <span className="col-span-2">{profile?.fullName || '---'}</span>
          </div>
          <div className="grid grid-cols-3">
            <span className="font-medium text-on-surface">Email</span>
            <span className="col-span-2">{profile?.email || '---'}</span>
          </div>
          <div className="grid grid-cols-3">
            <span className="font-medium text-on-surface">Teléfono</span>
            <span className="col-span-2">{profile?.phone || '---'}</span>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4 font-body text-sm text-on-surface-variant">
          <div className="grid grid-cols-3 items-center">
            <span className="font-medium text-on-surface">Primer Nombre</span>
            <input 
              type="text" 
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="col-span-2 border-outline-variant/30 rounded-md bg-transparent px-3 py-1 text-sm text-on-surface focus:border-on-primary-container focus:ring-1 focus:ring-on-primary-container transition-all"
            />
          </div>
          <div className="grid grid-cols-3 items-center">
            <span className="font-medium text-on-surface">Apellido</span>
            <input 
              type="text" 
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="col-span-2 border-outline-variant/30 rounded-md bg-transparent px-3 py-1 text-sm text-on-surface focus:border-on-primary-container focus:ring-1 focus:ring-on-primary-container transition-all"
            />
          </div>
          <div className="grid grid-cols-3 items-center">
            <span className="font-medium text-on-surface">Email</span>
            <span className="col-span-2 opacity-50">{profile?.email} (No editable)</span>
          </div>
          <div className="grid grid-cols-3 items-start pt-1">
            <span className="font-medium text-on-surface mt-1">Teléfono</span>
            <div className="col-span-2 flex flex-col gap-1">
              <input 
                type="tel"
                maxLength={9}
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value.replace(/\D/g, ''));
                  if (phoneError) setPhoneError('');
                }}
                className={`border-outline-variant/30 rounded-md bg-transparent px-3 py-1 text-sm text-on-surface focus:border-on-primary-container focus:ring-1 focus:ring-on-primary-container transition-all ${phoneError ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
              />
              {phoneError && <span className="text-xs text-red-500 font-medium">{phoneError}</span>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
