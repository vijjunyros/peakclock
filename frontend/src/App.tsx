import { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount, useWriteContract } from 'wagmi';
import { parseEther } from 'viem';

const CONTRACT = import.meta.env.VITE_CONTRACT_ADDRESS as `0x${string}`;

export default function App() {
  const { isConnected } = useAccount();
  const { writeContract, isPending } = useWriteContract();
  const [val, setVal] = useState('');

  return (
    <div style={{ minHeight: '100vh', background: '#0f172a', color: '#f1f5f9', fontFamily: 'system-ui', padding: '2rem' }}>
      <div style={{ maxWidth: 480, margin: '0 auto' }}>
        <div style={{ background: '#14b8a6', borderRadius: 16, padding: '1.5rem', marginBottom: '1.5rem', textAlign: 'center' }}>
          <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: 700 }}>PeakClock</h1>
          <p style={{ margin: '0.5rem 0 0', opacity: 0.9 }}>Timelock Scheduler — Schedule & execute</p>
        </div>
        <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}><ConnectButton /></div>
        {isConnected && (
          <div style={{ background: '#1e293b', borderRadius: 12, padding: '1.5rem' }}>
            <input value={val} onChange={e => setVal(e.target.value)} placeholder="Amount (USDC)"
              style={{ width: '100%', padding: '0.6rem', borderRadius: 8, border: 'none', background: '#334155', color: '#f1f5f9', marginBottom: '1rem', boxSizing: 'border-box' }} />
            <button disabled={isPending || !val} onClick={() => writeContract({ address: CONTRACT, abi: [{name:'schedule',type:'function',stateMutability:'nonpayable',inputs:[{name:'desc',type:'string'},{name:'delay',type:'uint256'}],outputs:[{type:'uint256'}]}] as const, functionName: 'schedule', args: [val, BigInt(3600)] })} style={{ width:'100%',padding:'0.7rem',borderRadius:8,border:'none',background:'#14b8a6',color:'#fff',fontWeight:600,cursor:'pointer' }}>{isPending ? 'Scheduling…' : 'Schedule Job'}</button>
          </div>
        )}
        <p style={{ textAlign: 'center', fontSize: '0.75rem', color: '#475569', marginTop: '1.5rem' }}>Arc Testnet · USDC Native · <a href={`https://testnet.arcscan.app/address/${CONTRACT}`} style={{ color: '#14b8a6' }} target="_blank">Contract ↗</a></p>
      </div>
    </div>
  );
}