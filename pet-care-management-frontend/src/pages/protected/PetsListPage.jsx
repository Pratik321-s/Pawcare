import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import DashboardLayout from '../../layouts/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import SearchBar from '../../components/common/SearchBar';
import PageHeader from '../../components/common/PageHeader';
import { petService } from '../../services/petService';
import { getPetEmoji } from '../../utils/helpers';

const PetsListPage = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchPets = async () => {
    try {
      const data = await petService.getAll();
      setPets(data);
    } catch {
      toast.error('Failed to load pets.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPets(); }, []);

  const filtered = pets.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.breed.toLowerCase().includes(search.toLowerCase()) ||
    p.gender.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await petService.delete(deleteId);
      toast.success('Pet removed successfully.');
      setPets(prev => prev.filter(p => p.id !== deleteId));
    } catch {
      toast.error('Failed to delete pet.');
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="My Pets"
        subtitle={`${pets.length} pet${pets.length !== 1 ? 's' : ''} registered`}
        action={
          <Link to="/pets/add" className="btn-primary d-flex align-items-center gap-2 text-decoration-none">
            <span>➕</span> Add Pet
          </Link>
        }
      />

      {loading ? (
        <div className="d-flex justify-content-center py-5"><LoadingSpinner size="lg" text="Loading pets..." /></div>
      ) : (
        <>
          {pets.length > 0 && (
            <div className="mb-4 max-w-sm w-100">
              <SearchBar value={search} onChange={setSearch} placeholder="Search by name, breed..." />
            </div>
          )}

          {filtered.length === 0 && !loading ? (
            <EmptyState
              icon="🐾"
              title={search ? 'No pets match your search' : 'No pets yet'}
              description={search ? 'Try a different search term.' : 'Add your first pet to get started!'}
              actionLabel={!search ? '+ Add Pet' : undefined}
              actionTo="/pets/add"
            />
          ) : (
            <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-4 animate-fade-in">
              {filtered.map((pet) => (
                <div key={pet.id} className="col">
                  <div className="card h-100 hover-shadow-warm-lg hover-translate-y-1 transition-all group">
                    <div className="bg-gradient-hero p-4 d-flex align-items-center justify-content-center">
                      <span className="text-5xl group-hover:scale-110 transition-transform">{getPetEmoji(pet.breed)}</span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-display text-lg text-forest-800 mb-1">{pet.name}</h3>
                      <p className="text-forest-500 text-sm mb-1">{pet.breed}</p>
                      <div className="d-flex align-items-center gap-3 text-xs text-forest-400 mb-3">
                        <span>🎂 {pet.age} yr</span>
                        <span>⚥ {pet.gender}</span>
                      </div>
                      <div className="d-flex align-items-center gap-2">
                        <Link to={`/pets/${pet.id}`} className="flex-fill text-center text-xs btn-secondary py-2 text-decoration-none">View</Link>
                        <Link to={`/pets/edit/${pet.id}`} className="flex-fill text-center text-xs btn-outline py-2 text-decoration-none">Edit</Link>
                        <button
                          onClick={() => setDeleteId(pet.id)}
                          className="w-8 h-8 d-flex align-items-center justify-content-center text-red-400 hover:text-red-600 hover-bg-red-50 rounded-2 transition-colors border-0 bg-transparent"
                          title="Delete"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      <ConfirmDialog
        isOpen={!!deleteId}
        title="Delete Pet?"
        message="This will permanently remove this pet and all related records. This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
        confirmLabel={deleting ? 'Deleting...' : 'Yes, Delete'}
      />
    </DashboardLayout>
  );
};

export default PetsListPage;
