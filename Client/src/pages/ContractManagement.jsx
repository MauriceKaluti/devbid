// src/components/contracts/ContractManagement.js
import React, { useEffect, useState, useContext } from 'react';
import { contractAPI } from '../api'; // Assuming contractAPI is defined in api.js
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const ContractManagement = () => {
  const {user } = useAuth();
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContracts = async () => {
      try {
        // Assuming contractAPI.getContracts() fetches all user contracts
        const res = await contractAPI.getContracts();
        setContracts(res.data);
      } catch (err) {
        setError('Failed to load contracts');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (user) {
      fetchContracts();
    }
  }, [user]);

  const handleCreateContract = async (bidId) => {
    try {
      // Assuming createContract takes { bid_id }
      await contractAPI.createContract({ bid_id: bidId });
      // Refresh contracts
      const res = await contractAPI.getContracts();
      setContracts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p>Loading contracts...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Contract Management</h1>
      <p>Manage your contracts as employer or freelancer.</p>
      <div className="mt-4">
        <h2 className="text-xl">Your Contracts</h2>
        {contracts.length === 0 ? (
          <p>No contracts found.</p>
        ) : (
          <ul className="list-disc pl-5">
            {contracts.map(contract => (
              <li key={contract.id} className="mb-2">
                <span>Contract #{contract.id} - Status: {contract.status}</span>
                <Link to={`/contracts/${contract.id}/milestones`} className="ml-4 text-blue-500">Manage Milestones</Link>
              </li>
            ))}
          </ul>
        )}
      </div>
      {/* Example: Create from bid - in practice, this might be in BidList */}
      <div className="mt-4">
        <h2 className="text-xl">Create Contract from Bid</h2>
        <input type="number" placeholder="Bid ID" id="bidId" className="border p-2 mr-2" />
        <button onClick={() => handleCreateContract(document.getElementById('bidId').value)} className="bg-green-500 text-white p-2">
          Create Contract
        </button>
      </div>
    </div>
  );
};

export default ContractManagement;