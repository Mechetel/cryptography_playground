import React from 'react';
import { Lock, Unlock, Key, Image, FileText, ArrowRight, Shield, User } from 'lucide-react';

const App = () => {
  return (
    <div className="w-full min-h-screen mx-auto p-4 bg-gradient-to-br from-gray-50 to-gray-100">
      <h1 className="text-2xl font-bold text-center mb-4 text-gray-800">
        Steganography with Encryption
      </h1>

      {/* AES SCHEME */}
      <div className="bg-white rounded-xl shadow-lg p-4 mb-4">
        <h2 className="text-lg font-bold mb-3 text-blue-600 flex items-center gap-2">
          <Shield className="w-5 h-5" />
          AES (Symmetric Encryption)
        </h2>

        {/* Problem notice */}
        <div className="mb-3 bg-red-50 border-l-4 border-red-400 p-2">
          <p className="text-xs font-semibold text-red-700">⚠️ PREREQUISITE: Alice and Bob must securely exchange password beforehand</p>
        </div>

        <div className="flex items-stretch gap-1.5 overflow-x-auto pb-2">
          {/* Alice's actions */}
          <div className="flex-shrink-0 bg-pink-50 rounded-lg border-2 border-pink-300 p-2">
            <div className="flex items-center gap-1.5 mb-2 pb-1.5 border-b-2 border-pink-200">
              <User className="w-4 h-4 text-pink-500" />
              <span className="font-bold text-xs">Alice</span>
            </div>
            
            <div className="flex items-center gap-1.5">
              {/* Message */}
              <div className="bg-green-100 p-1.5 rounded border-2 border-green-400 w-20">
                <FileText className="w-4 h-4 text-green-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">Message</p>
                <p className="text-xs text-center text-gray-600">"Secret"</p>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              {/* AES encryption */}
              <div className="bg-yellow-100 p-1.5 rounded border-2 border-yellow-400 w-24">
                <Lock className="w-4 h-4 text-yellow-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">AES Encrypt</p>
                <div className="text-xs text-center mt-1 bg-yellow-200 px-1 py-0.5 rounded">
                  <Key className="w-2 h-2 inline" /> password
                </div>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              {/* SteganoGAN Encode with password + image */}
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

          {/* Bob's actions */}
          <div className="flex-shrink-0 bg-blue-50 rounded-lg border-2 border-blue-300 p-2">
            <div className="flex items-center gap-1.5 mb-2 pb-1.5 border-b-2 border-blue-200">
              <User className="w-4 h-4 text-blue-500" />
              <span className="font-bold text-xs">Bob</span>
            </div>
            
            <div className="flex items-center gap-1.5">
              {/* SteganoGAN Decode with password + image */}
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

              {/* AES decryption */}
              <div className="bg-yellow-100 p-1.5 rounded border-2 border-yellow-400 w-24">
                <Unlock className="w-4 h-4 text-yellow-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">AES Decrypt</p>
                <div className="text-xs text-center mt-1 bg-yellow-200 px-1 py-0.5 rounded">
                  <Key className="w-2 h-2 inline" /> password
                </div>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              {/* Original message */}
              <div className="bg-green-100 p-1.5 rounded border-2 border-green-400 w-20">
                <FileText className="w-4 h-4 text-green-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">Message</p>
                <p className="text-xs text-center text-gray-600">"Secret"</p>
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

        {/* Success notice */}
        <div className="mb-3 bg-green-50 border-l-4 border-green-400 p-2">
          <p className="text-xs font-semibold text-green-700">✅ PREREQUISITE: Bob generates keys and shares public key OPENLY</p>
        </div>

        <div className="flex items-stretch gap-1.5 overflow-x-auto pb-2">
          {/* Bob generates keys */}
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

          {/* Public key transfer */}
          <div className="flex-shrink-0 bg-green-100 px-2 py-1.5 rounded-lg border-2 border-green-300 self-center">
            <p className="text-xs font-semibold text-center">Public Key</p>
            <p className="text-xs text-center">🔓 Open</p>
          </div>

          <ArrowRight className="w-4 h-4 text-green-500 flex-shrink-0 self-center" />

          {/* Alice's actions */}
          <div className="flex-shrink-0 bg-pink-50 rounded-lg border-2 border-pink-300 p-2">
            <div className="flex items-center gap-1.5 mb-2 pb-1.5 border-b-2 border-pink-200">
              <User className="w-4 h-4 text-pink-500" />
              <span className="font-bold text-xs">Alice</span>
            </div>
            
            <div className="flex items-center gap-1.5">
              {/* Message */}
              <div className="bg-green-100 p-1.5 rounded border-2 border-green-400 w-20">
                <FileText className="w-4 h-4 text-green-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">Message</p>
                <p className="text-xs text-center text-gray-600">"Secret"</p>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              {/* RSA encryption */}
              <div className="bg-yellow-100 p-1.5 rounded border-2 border-yellow-400 w-24">
                <Lock className="w-4 h-4 text-yellow-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">RSA Encrypt</p>
                <div className="text-xs text-center mt-1 bg-green-200 px-1 py-0.5 rounded">
                  <Key className="w-2 h-2 inline" /> Public 🔓
                </div>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              {/* SteganoGAN Encode (no password) + image */}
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

          {/* Bob's actions */}
          <div className="flex-shrink-0 bg-blue-50 rounded-lg border-2 border-blue-300 p-2">
            <div className="flex items-center gap-1.5 mb-2 pb-1.5 border-b-2 border-blue-200">
              <User className="w-4 h-4 text-blue-500" />
              <span className="font-bold text-xs">Bob</span>
            </div>
            
            <div className="flex items-center gap-1.5">
              {/* SteganoGAN Decode (no password) + image */}
              <div className="bg-purple-100 p-1.5 rounded border-2 border-purple-400 w-28">
                <Image className="w-4 h-4 text-purple-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">SteganoGAN Decode</p>
                <p className="text-xs text-center text-gray-500 mt-1">No password</p>
                <div className="w-full h-5 bg-gradient-to-r from-blue-200 to-pink-200 rounded mt-1 flex items-center justify-center">
                  <span className="text-xs">🖼️</span>
                </div>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              {/* RSA decryption */}
              <div className="bg-yellow-100 p-1.5 rounded border-2 border-yellow-400 w-24">
                <Unlock className="w-4 h-4 text-yellow-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">RSA Decrypt</p>
                <div className="text-xs text-center mt-1 bg-blue-200 px-1 py-0.5 rounded">
                  <Key className="w-2 h-2 inline" /> Private 🔒
                </div>
              </div>

              <ArrowRight className="w-3 h-3 text-gray-400" />

              {/* Original message */}
              <div className="bg-green-100 p-1.5 rounded border-2 border-green-400 w-20">
                <FileText className="w-4 h-4 text-green-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-center">Message</p>
                <p className="text-xs text-center text-gray-600">"Secret"</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 bg-gray-100 p-2 rounded-lg">
          <p className="text-xs text-gray-700">
            <strong>Key feature:</strong> Public key 🔓 for encryption, private key 🔒 for decryption. No password for steganography.
            <span className="text-green-600 font-semibold"> Advantage: </span>Public key can be shared openly!
          </p>
        </div>
      </div>

      {/* Comparison table */}
      <div className="bg-white rounded-xl shadow-lg p-4">
        <h2 className="text-lg font-bold mb-2 text-gray-800 text-center">Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2 text-left">Aspect</th>
                <th className="p-2 text-left bg-blue-100">AES</th>
                <th className="p-2 text-left bg-purple-100">RSA</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-2 font-semibold">Encryption type</td>
                <td className="p-2 bg-blue-50">Symmetric (one key)</td>
                <td className="p-2 bg-purple-50">Asymmetric (two keys)</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-semibold">Key exchange</td>
                <td className="p-2 bg-blue-50">❌ Password sharing problem</td>
                <td className="p-2 bg-purple-50">✅ Public key shared openly</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-semibold">Steganography</td>
                <td className="p-2 bg-blue-50">Uses password for embed/extract</td>
                <td className="p-2 bg-purple-50">No password needed</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-semibold">Speed</td>
                <td className="p-2 bg-blue-50">⚡ Very fast</td>
                <td className="p-2 bg-purple-50">🐌 Slow (100-1000x slower)</td>
              </tr>
              <tr>
                <td className="p-2 font-semibold">Data size</td>
                <td className="p-2 bg-blue-50">✅ Unlimited</td>
                <td className="p-2 bg-purple-50">❌ Limited (~214 bytes for RSA-2048)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default App;