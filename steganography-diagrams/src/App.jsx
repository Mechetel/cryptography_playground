import React from 'react';
import { Lock, Unlock, Key, Image, FileText, ArrowRight, Shield, User, Brain, Zap } from 'lucide-react';

const App = () => {
  return (
    <div className="w-full min-h-screen mx-auto p-4 bg-gradient-to-br from-gray-50 to-gray-100">
      <h1 className="text-2xl font-bold text-center mb-4 text-gray-800">
        Steganography with Encryption Evolution
      </h1>

      {/* AES SCHEME */}
      <div className="bg-white rounded-xl shadow-lg p-4 mb-4">
        <h2 className="text-lg font-bold mb-3 text-blue-600 flex items-center gap-2">
          <Shield className="w-5 h-5" />
          AES (Symmetric Encryption)
        </h2>

        <div className="mb-3 bg-red-50 border-l-4 border-red-400 p-2">
          <p className="text-xs font-semibold text-red-700">⚠️ PREREQUISITE: Alice and Bob must securely exchange password beforehand</p>
        </div>

        <div className="flex items-stretch gap-1.5 overflow-x-auto pb-2">
          <div className="flex-shrink-0 bg-pink-50 rounded-lg border-2 border-pink-300 p-2">
            <div className="flex items-center gap-1.5 mb-2 pb-1.5 border-b-2 border-pink-200">
              <User className="w-4 h-4 text-pink-500" />
              <span className="font-bold text-xs">Alice</span>
            </div>
            
            <div className="flex items-center gap-1.5">
              <div className="bg-green-100 p-1.5 rounded border-2 border-green-400 w-20">
                <FileText className="w-4 h-4 text-green-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">Message</p>
                <p className="text-xs text-center text-gray-600">&quot;Secret&quot;</p>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              <div className="bg-yellow-100 p-1.5 rounded border-2 border-yellow-400 w-24">
                <Lock className="w-4 h-4 text-yellow-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">AES Encrypt</p>
                <div className="text-xs text-center mt-1 bg-yellow-200 px-1 py-0.5 rounded">
                  <Key className="w-2 h-2 inline" /> password
                </div>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              <div className="bg-purple-100 p-1.5 rounded border-2 border-purple-400 w-28">
                <Image className="w-4 h-4 text-purple-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">SteganoGAN Encode</p>
                <div className="text-xs text-center mt-1 bg-purple-200 px-1 py-0.5 rounded">
                  <Key className="w-2 h-2 inline" /> password
                </div>
                <div className="w-full h-5 bg-gradient-to-r from-blue-200 to-pink-200 rounded mt-1 flex items-center justify-center">
                  <span className="text-xs">🖼️</span>
                </div>
              </div>
            </div>
          </div>

          <ArrowRight className="w-5 h-5 text-red-500 flex-shrink-0 self-center" />
          
          <div className="flex-shrink-0 bg-red-100 px-2 py-1.5 rounded-lg border-2 border-red-300 self-center">
            <p className="text-xs font-bold text-red-700">Transfer</p>
          </div>

          <ArrowRight className="w-5 h-5 text-red-500 flex-shrink-0 self-center" />

          <div className="flex-shrink-0 bg-blue-50 rounded-lg border-2 border-blue-300 p-2">
            <div className="flex items-center gap-1.5 mb-2 pb-1.5 border-b-2 border-blue-200">
              <User className="w-4 h-4 text-blue-500" />
              <span className="font-bold text-xs">Bob</span>
            </div>
            
            <div className="flex items-center gap-1.5">
              <div className="bg-purple-100 p-1.5 rounded border-2 border-purple-400 w-28">
                <Image className="w-4 h-4 text-purple-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">SteganoGAN Decode</p>
                <div className="text-xs text-center mt-1 bg-purple-200 px-1 py-0.5 rounded">
                  <Key className="w-2 h-2 inline" /> password
                </div>
                <div className="w-full h-5 bg-gradient-to-r from-blue-200 to-pink-200 rounded mt-1 flex items-center justify-center">
                  <span className="text-xs">🖼️</span>
                </div>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              <div className="bg-yellow-100 p-1.5 rounded border-2 border-yellow-400 w-24">
                <Unlock className="w-4 h-4 text-yellow-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">AES Decrypt</p>
                <div className="text-xs text-center mt-1 bg-yellow-200 px-1 py-0.5 rounded">
                  <Key className="w-2 h-2 inline" /> password
                </div>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              <div className="bg-green-100 p-1.5 rounded border-2 border-green-400 w-20">
                <FileText className="w-4 h-4 text-green-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">Message</p>
                <p className="text-xs text-center text-gray-600">&quot;Secret&quot;</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 bg-gray-100 p-2 rounded-lg">
          <p className="text-xs text-gray-700">
            <strong>Key feature:</strong> Same password for encryption, steganography embedding/extraction, and decryption.
            <span className="text-red-600 font-semibold"> Problem: </span>How to securely share the password?
          </p>
        </div>
      </div>

      {/* RSA SCHEME */}
      <div className="bg-white rounded-xl shadow-lg p-4 mb-4">
        <h2 className="text-lg font-bold mb-3 text-purple-600 flex items-center gap-2">
          <Shield className="w-5 h-5" />
          RSA (Asymmetric Encryption)
        </h2>

        <div className="mb-3 bg-green-50 border-l-4 border-green-400 p-2">
          <p className="text-xs font-semibold text-green-700">✅ PREREQUISITE: Bob generates keys and shares public key OPENLY</p>
        </div>

        <div className="flex items-stretch gap-1.5 overflow-x-auto pb-2">
          <div className="flex-shrink-0 bg-blue-50 rounded-lg border-2 border-blue-300 p-2">
            <div className="flex items-center gap-1.5 mb-2 pb-1.5 border-b-2 border-blue-200">
              <User className="w-4 h-4 text-blue-500" />
              <span className="font-bold text-xs">Bob</span>
            </div>
            <div className="text-xs bg-blue-200 px-2 py-0.5 rounded mb-1 text-center">
              <Key className="w-2 h-2 inline" /> Private 🔒
            </div>
            <div className="text-xs bg-green-200 px-2 py-0.5 rounded text-center">
              <Key className="w-2 h-2 inline" /> Public 🔓
            </div>
          </div>

          <ArrowRight className="w-4 h-4 text-green-500 flex-shrink-0 self-center" />

          <div className="flex-shrink-0 bg-green-100 px-2 py-1.5 rounded-lg border-2 border-green-300 self-center">
            <p className="text-xs font-semibold text-center">Public Key</p>
            <p className="text-xs text-center">🔓 Open</p>
          </div>

          <ArrowRight className="w-4 h-4 text-green-500 flex-shrink-0 self-center" />

          <div className="flex-shrink-0 bg-pink-50 rounded-lg border-2 border-pink-300 p-2">
            <div className="flex items-center gap-1.5 mb-2 pb-1.5 border-b-2 border-pink-200">
              <User className="w-4 h-4 text-pink-500" />
              <span className="font-bold text-xs">Alice</span>
            </div>
            
            <div className="flex items-center gap-1.5">
              <div className="bg-green-100 p-1.5 rounded border-2 border-green-400 w-20">
                <FileText className="w-4 h-4 text-green-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">Message</p>
                <p className="text-xs text-center text-gray-600">&quot;Secret&quot;</p>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              <div className="bg-yellow-100 p-1.5 rounded border-2 border-yellow-400 w-24">
                <Lock className="w-4 h-4 text-yellow-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">RSA Encrypt</p>
                <div className="text-xs text-center mt-1 bg-green-200 px-1 py-0.5 rounded">
                  <Key className="w-2 h-2 inline" /> Public 🔓
                </div>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              <div className="bg-purple-100 p-1.5 rounded border-2 border-purple-400 w-28">
                <Image className="w-4 h-4 text-purple-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">SteganoGAN Encode</p>
                <p className="text-xs text-center text-gray-500 mt-1">No password</p>
                <div className="w-full h-5 bg-gradient-to-r from-blue-200 to-pink-200 rounded mt-1 flex items-center justify-center">
                  <span className="text-xs">🖼️</span>
                </div>
              </div>
            </div>
          </div>

          <ArrowRight className="w-5 h-5 text-red-500 flex-shrink-0 self-center" />
          
          <div className="flex-shrink-0 bg-red-100 px-2 py-1.5 rounded-lg border-2 border-red-300 self-center">
            <p className="text-xs font-bold text-red-700">Transfer</p>
          </div>

          <ArrowRight className="w-5 h-5 text-red-500 flex-shrink-0 self-center" />

          <div className="flex-shrink-0 bg-blue-50 rounded-lg border-2 border-blue-300 p-2">
            <div className="flex items-center gap-1.5 mb-2 pb-1.5 border-b-2 border-blue-200">
              <User className="w-4 h-4 text-blue-500" />
              <span className="font-bold text-xs">Bob</span>
            </div>
            
            <div className="flex items-center gap-1.5">
              <div className="bg-purple-100 p-1.5 rounded border-2 border-purple-400 w-28">
                <Image className="w-4 h-4 text-purple-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">SteganoGAN Decode</p>
                <p className="text-xs text-center text-gray-500 mt-1">No password</p>
                <div className="w-full h-5 bg-gradient-to-r from-blue-200 to-pink-200 rounded mt-1 flex items-center justify-center">
                  <span className="text-xs">🖼️</span>
                </div>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              <div className="bg-yellow-100 p-1.5 rounded border-2 border-yellow-400 w-24">
                <Unlock className="w-4 h-4 text-yellow-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">RSA Decrypt</p>
                <div className="text-xs text-center mt-1 bg-blue-200 px-1 py-0.5 rounded">
                  <Key className="w-2 h-2 inline" /> Private 🔒
                </div>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              <div className="bg-green-100 p-1.5 rounded border-2 border-green-400 w-20">
                <FileText className="w-4 h-4 text-green-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">Message</p>
                <p className="text-xs text-center text-gray-600">&quot;Secret&quot;</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 bg-gray-100 p-2 rounded-lg">
          <p className="text-xs text-gray-700">
            <strong>Key feature:</strong> Public key 🔓 for encryption, private key 🔒 for decryption. No password for steganography.
            <span className="text-green-600 font-semibold"> Advantage: </span>Public key can be shared openly!
            <span className="text-orange-600 font-semibold"> Limitations: </span>Slow, limited data size (~214 bytes)
          </p>
        </div>
      </div>

      {/* NEURAL CRYPTO SCHEME */}
      <div className="bg-white rounded-xl shadow-lg p-4 mb-4 border-4 border-emerald-300">
        <h2 className="text-lg font-bold mb-3 text-emerald-600 flex items-center gap-2">
          <Brain className="w-5 h-5" />
          NeuralCryptoEngine + SteganoGAN (Neural-Enhanced Hybrid)
        </h2>

        <div className="mb-3 bg-emerald-50 border-l-4 border-emerald-400 p-2">
          <p className="text-xs font-semibold text-emerald-700">🚀 INNOVATION: Neural Key Derivation + Image-Locking + Self-Contained Format</p>
        </div>

        <div className="flex items-stretch gap-1.5 overflow-x-auto pb-2">
          <div className="flex-shrink-0 bg-pink-50 rounded-lg border-2 border-pink-300 p-2">
            <div className="flex items-center gap-1.5 mb-2 pb-1.5 border-b-2 border-pink-200">
              <User className="w-4 h-4 text-pink-500" />
              <span className="font-bold text-xs">Alice</span>
            </div>
            
            <div className="flex items-center gap-1.5">
              <div className="bg-green-100 p-1.5 rounded border-2 border-green-400 w-20">
                <FileText className="w-4 h-4 text-green-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">Message</p>
                <p className="text-xs text-center text-gray-600">&quot;Secret&quot;</p>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              <div className="bg-indigo-100 p-1.5 rounded border-2 border-indigo-400 w-28">
                <Brain className="w-4 h-4 text-indigo-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">Neural KDF</p>
                <div className="text-xs text-center mt-1 bg-indigo-200 px-1 py-0.5 rounded">
                  <Key className="w-2 h-2 inline" /> password
                </div>
                <p className="text-xs text-center text-gray-600 mt-0.5">→ 256-bit key</p>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              <div className="bg-teal-100 p-1.5 rounded border-2 border-teal-400 w-24">
                <Image className="w-4 h-4 text-teal-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">pHash Extract</p>
                <div className="w-full h-5 bg-gradient-to-r from-blue-200 to-pink-200 rounded mt-1 flex items-center justify-center">
                  <span className="text-xs">🖼️</span>
                </div>
                <p className="text-xs text-center text-gray-600 mt-0.5">Image hash</p>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              <div className="bg-yellow-100 p-1.5 rounded border-2 border-yellow-400 w-28">
                <Lock className="w-4 h-4 text-yellow-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">AES-GCM</p>
                <div className="text-xs text-center mt-1 bg-yellow-200 px-1 py-0.5 rounded">
                  Neural key + Image hash
                </div>
                <p className="text-xs text-center text-emerald-600 font-semibold mt-0.5">🔗 Image-Locked</p>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              <div className="bg-purple-100 p-1.5 rounded border-2 border-purple-400 w-28">
                <Image className="w-4 h-4 text-purple-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">SteganoGAN Encode</p>
                <div className="text-xs text-center mt-1 bg-purple-200 px-1 py-0.5 rounded">
                  Self-contained payload
                </div>
                <div className="w-full h-5 bg-gradient-to-r from-blue-200 to-pink-200 rounded mt-1 flex items-center justify-center">
                  <span className="text-xs">🖼️</span>
                </div>
              </div>
            </div>
          </div>

          <ArrowRight className="w-5 h-5 text-red-500 flex-shrink-0 self-center" />
          
          <div className="flex-shrink-0 bg-red-100 px-2 py-1.5 rounded-lg border-2 border-red-300 self-center">
            <p className="text-xs font-bold text-red-700">Transfer</p>
            <p className="text-xs text-center text-gray-600">Stego image only</p>
          </div>

          <ArrowRight className="w-5 h-5 text-red-500 flex-shrink-0 self-center" />

          <div className="flex-shrink-0 bg-blue-50 rounded-lg border-2 border-blue-300 p-2">
            <div className="flex items-center gap-1.5 mb-2 pb-1.5 border-b-2 border-blue-200">
              <User className="w-4 h-4 text-blue-500" />
              <span className="font-bold text-xs">Bob</span>
            </div>
            
            <div className="flex items-center gap-1.5">
              <div className="bg-purple-100 p-1.5 rounded border-2 border-purple-400 w-28">
                <Image className="w-4 h-4 text-purple-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">SteganoGAN Decode</p>
                <div className="text-xs text-center mt-1 bg-purple-200 px-1 py-0.5 rounded">
                  Extract payload
                </div>
                <div className="w-full h-5 bg-gradient-to-r from-blue-200 to-pink-200 rounded mt-1 flex items-center justify-center">
                  <span className="text-xs">🖼️</span>
                </div>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              <div className="bg-gray-100 p-1.5 rounded border-2 border-gray-400 w-24">
                <FileText className="w-4 h-4 text-gray-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">Parse Header</p>
                <p className="text-xs text-center text-gray-600 mt-1">flags, checksum</p>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              <div className="bg-teal-100 p-1.5 rounded border-2 border-teal-400 w-24">
                <Image className="w-4 h-4 text-teal-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">pHash Extract</p>
                <div className="w-full h-5 bg-gradient-to-r from-blue-200 to-pink-200 rounded mt-1 flex items-center justify-center">
                  <span className="text-xs">🖼️</span>
                </div>
                <p className="text-xs text-center text-gray-600 mt-0.5">Verify image</p>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              <div className="bg-indigo-100 p-1.5 rounded border-2 border-indigo-400 w-28">
                <Brain className="w-4 h-4 text-indigo-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">Neural KDF</p>
                <div className="text-xs text-center mt-1 bg-indigo-200 px-1 py-0.5 rounded">
                  <Key className="w-2 h-2 inline" /> password
                </div>
                <p className="text-xs text-center text-gray-600 mt-0.5">→ 256-bit key</p>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              <div className="bg-yellow-100 p-1.5 rounded border-2 border-yellow-400 w-28">
                <Unlock className="w-4 h-4 text-yellow-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">AES-GCM</p>
                <div className="text-xs text-center mt-1 bg-yellow-200 px-1 py-0.5 rounded">
                  Neural key + Image hash
                </div>
                <p className="text-xs text-center text-emerald-600 font-semibold mt-0.5">✅ Verified</p>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              <div className="bg-green-100 p-1.5 rounded border-2 border-green-400 w-20">
                <FileText className="w-4 h-4 text-green-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">Message</p>
                <p className="text-xs text-center text-gray-600">&quot;Secret&quot;</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 bg-emerald-50 p-2 rounded-lg border border-emerald-200">
          <p className="text-xs text-gray-700 mb-2">
            <strong className="text-emerald-700">Revolutionary features:</strong>
          </p>
          <ul className="text-xs space-y-1 ml-3">
            <li className="flex items-start gap-1">
              <Brain className="w-3 h-3 text-indigo-600 mt-0.5 flex-shrink-0" />
              <span><strong>Neural Key Derivation:</strong> Password → Neural Network → Unique 256-bit encryption key</span>
            </li>
            <li className="flex items-start gap-1">
              <Zap className="w-3 h-3 text-emerald-600 mt-0.5 flex-shrink-0" />
              <span><strong>Image-Locking:</strong> Message tied to specific cover image via perceptual hash - cannot decrypt with wrong image!</span>
            </li>
            <li className="flex items-start gap-1">
              <Shield className="w-3 h-3 text-blue-600 mt-0.5 flex-shrink-0" />
              <span><strong>Self-Contained:</strong> All metadata embedded in payload (version, flags, checksum, image hash)</span>
            </li>
            <li className="flex items-start gap-1">
              <Lock className="w-3 h-3 text-yellow-600 mt-0.5 flex-shrink-0" />
              <span><strong>AES-GCM:</strong> Fast symmetric encryption with authentication (no RSA size limits)</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Comparison table */}
      <div className="bg-white rounded-xl shadow-lg p-4">
        <h2 className="text-lg font-bold mb-2 text-gray-800 text-center">Comprehensive Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2 text-left">Aspect</th>
                <th className="p-2 text-left bg-blue-100">AES</th>
                <th className="p-2 text-left bg-purple-100">RSA</th>
                <th className="p-2 text-left bg-emerald-100">NeuralCrypto</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-2 font-semibold">Encryption type</td>
                <td className="p-2 bg-blue-50">Symmetric (one key)</td>
                <td className="p-2 bg-purple-50">Asymmetric (two keys)</td>
                <td className="p-2 bg-emerald-50">Hybrid (Neural+AES-GCM)</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-semibold">Key generation</td>
                <td className="p-2 bg-blue-50">PBKDF2 (standard)</td>
                <td className="p-2 bg-purple-50">RSA keypair</td>
                <td className="p-2 bg-emerald-50">🧠 Neural Network</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-semibold">Key exchange</td>
                <td className="p-2 bg-blue-50">❌ Password sharing problem</td>
                <td className="p-2 bg-purple-50">✅ Public key shared openly</td>
                <td className="p-2 bg-emerald-50">⚡ Password-based (like AES)</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-semibold">Image-Locking</td>
                <td className="p-2 bg-blue-50">❌ No</td>
                <td className="p-2 bg-purple-50">❌ No</td>
                <td className="p-2 bg-emerald-50">✅ Yes (perceptual hash)</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-semibold">Self-contained</td>
                <td className="p-2 bg-blue-50">❌ No (password in image)</td>
                <td className="p-2 bg-purple-50">❌ No (external keys)</td>
                <td className="p-2 bg-emerald-50">✅ Yes (all metadata embedded)</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-semibold">Steganography</td>
                <td className="p-2 bg-blue-50">Uses password</td>
                <td className="p-2 bg-purple-50">No password</td>
                <td className="p-2 bg-emerald-50">Uses password</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-semibold">Speed</td>
                <td className="p-2 bg-blue-50">⚡ Very fast</td>
                <td className="p-2 bg-purple-50">🐌 Slow (100-1000x slower)</td>
                <td className="p-2 bg-emerald-50">⚡ Fast (AES-based)</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-semibold">Data size</td>
                <td className="p-2 bg-blue-50">✅ Unlimited</td>
                <td className="p-2 bg-purple-50">❌ Limited (~214 bytes)</td>
                <td className="p-2 bg-emerald-50">✅ Unlimited</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-semibold">Attack resistance</td>
                <td className="p-2 bg-blue-50">Medium (standard crypto)</td>
                <td className="p-2 bg-purple-50">High (asymmetric)</td>
                <td className="p-2 bg-emerald-50">🔥 Very High (neural + image-lock)</td>
              </tr>
              <tr>
                <td className="p-2 font-semibold">Pickling support</td>
                <td className="p-2 bg-blue-50">✅ Yes</td>
                <td className="p-2 bg-purple-50">❌ No (CFFI objects)</td>
                <td className="p-2 bg-emerald-50">✅ Yes (property-based backend)</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div className="mt-4 p-3 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg border-2 border-emerald-300">
          <p className="text-sm font-bold text-emerald-800 mb-2">🏆 Why NeuralCryptoEngine is Superior:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
            <div className="flex items-start gap-2">
              <span className="text-emerald-600 font-bold">1.</span>
              <span><strong>Neural Key Derivation:</strong> Unique keys derived by neural network make brute-force attacks exponentially harder</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-emerald-600 font-bold">2.</span>
              <span><strong>Image-Locking:</strong> Even with correct password, wrong cover image = decryption fails</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-emerald-600 font-bold">3.</span>
              <span><strong>No External Dependencies:</strong> All metadata embedded in payload, no separate key files needed</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-emerald-600 font-bold">4.</span>
              <span><strong>Best of Both Worlds:</strong> AES speed + RSA-level security + neural enhancement</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;