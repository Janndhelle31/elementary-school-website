'use client';

export default function TestTailwind() {
  return (
    <div>
      {/* Test 1: Inline style */}
      <div style={{ color: 'red', background: 'yellow', padding: '20px' }}>
        Inline Style Test (should be red on yellow)
      </div>
      
      {/* Test 2: Manual CSS via style tag */}
      <style>{`
        .test-manual {
          color: blue !important;
          background: orange !important;
          padding: 20px !important;
        }
      `}</style>
      <div className="test-manual">
        Manual CSS via style tag (should be blue on orange)
      </div>
      
      {/* Test 3: Tailwind */}
      <div className="p-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white">
        Tailwind Gradient (should be purple to pink)
      </div>
    </div>
  );
}