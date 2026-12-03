import { useState, type FormEvent } from 'react';
import { Plus, Star, Trash2 } from 'lucide-react';
import type { Restaurant } from '../types';

interface RestaurantsPageProps {
  restaurants: Restaurant[];
  onCreate: (payload: {
    name: string;
    cuisine: string;
    deliveryTime: string;
    deliveryInfo: string;
    discountTag?: string;
    imageUrl?: string;
    isPromoted?: boolean;
  }) => Promise<void>;
  onTogglePromoted: (id: string, isPromoted: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export function RestaurantsPage({
  restaurants,
  onCreate,
  onTogglePromoted,
  onDelete,
}: RestaurantsPageProps) {
  const [name, setName] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('20-25 min');
  const [deliveryInfo, setDeliveryInfo] = useState('Free delivery above ₹299');
  const [discountTag, setDiscountTag] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !cuisine.trim()) return;
    setSaving(true);
    try {
      await onCreate({
        name: name.trim(),
        cuisine: cuisine.trim(),
        deliveryTime: deliveryTime.trim(),
        deliveryInfo: deliveryInfo.trim(),
        discountTag: discountTag.trim() || undefined,
        imageUrl: imageUrl.trim() || undefined,
      });
      setName('');
      setCuisine('');
      setDiscountTag('');
      setImageUrl('');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <form className="card" onSubmit={handleSubmit}>
        <div className="card-header">
          <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>
            Add Partner Restaurant
          </h2>
        </div>
        <div className="form-grid">
          <input
            className="input"
            placeholder="Restaurant Name *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            className="input"
            placeholder="Cuisine (e.g. Biryani • North Indian) *"
            value={cuisine}
            onChange={(e) => setCuisine(e.target.value)}
            required
          />
          <input
            className="input"
            placeholder="Delivery Time (e.g. 20-25 min)"
            value={deliveryTime}
            onChange={(e) => setDeliveryTime(e.target.value)}
          />
          <input
            className="input"
            placeholder="Delivery Info"
            value={deliveryInfo}
            onChange={(e) => setDeliveryInfo(e.target.value)}
          />
          <input
            className="input"
            placeholder="Discount Tag (optional)"
            value={discountTag}
            onChange={(e) => setDiscountTag(e.target.value)}
          />
          <input
            className="input"
            placeholder="Image URL (optional)"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
        </div>
        <div style={{ marginTop: 14 }}>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            <Plus size={16} />
            <span>{saving ? 'Adding...' : 'Add Restaurant'}</span>
          </button>
        </div>
      </form>

      <div className="card">
        <div className="card-header">
          <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>
            All Restaurants ({restaurants.length})
          </h2>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Kitchen</th>
                <th>Cuisine</th>
                <th>Rating</th>
                <th>Delivery</th>
                <th>Featured</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {restaurants.map((rest) => (
                <tr key={rest.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <img className="thumb" src={rest.imageUrl} alt={rest.name} />
                      <div>
                        <div style={{ fontWeight: 700 }}>{rest.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--hr-muted)' }}>
                          {rest.discountTag || rest.distance}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>{rest.cuisine}</td>
                  <td>
                    <span className="badge badge-green">
                      <Star size={12} /> {rest.rating.toFixed(1)}
                    </span>
                  </td>
                  <td>
                    <div>{rest.deliveryTime}</div>
                    <div style={{ fontSize: 12, color: 'var(--hr-muted)' }}>
                      {rest.deliveryInfo}
                    </div>
                  </td>
                  <td>
                    <button
                      type="button"
                      className={`btn ${
                        rest.isPromoted ? 'btn-primary' : 'btn-outline'
                      }`}
                      style={{ padding: '6px 12px', fontSize: 12 }}
                      onClick={() =>
                        onTogglePromoted(rest.id, !rest.isPromoted)
                      }
                    >
                      {rest.isPromoted ? 'Featured' : 'Standard'}
                    </button>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-danger-soft"
                      style={{ padding: '7px 10px' }}
                      onClick={() => onDelete(rest.id)}
                      aria-label={`Delete ${rest.name}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
