# Unity ParticleSystem Guide

A comprehensive guide to Unity's Particle System, covering all modules with support for multiple Unity versions and languages.

## Features

- 📚 Complete coverage of all ParticleSystem modules
- 🔄 Version switching: Unity 2022, Unity 6, Tuanjie 1.9.x
- 🌐 Bilingual support: English and Chinese
- 🎥 YouTube video tutorials embedded
- 📸 Unity Editor screenshots and diagrams
- ⚡ Built with Vite for fast development

## Modules Covered

- Main Module
- Emission
- Shape
- Velocity over Lifetime
- Limit Velocity over Lifetime
- Inherit Velocity
- Size over Lifetime
- Rotation over Lifetime
- Color over Lifetime
- Noise
- Sub Emitters
- Trails
- Renderer

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Build

```bash
npm run build
```

### Deploy to GitHub Pages

```bash
npm run deploy
```

## Project Structure

```
├── index.html                 # Main entry point
├── vite.config.js             # Vite configuration
├── package.json               # Dependencies and scripts
├── src/
│   ├── main.js                # Application logic
│   ├── style.css              # Styles
│   ├── i18n/
│   │   ├── en.json            # English translations
│   │   └── zh.json            # Chinese translations
│   └── versions/
│       ├── unity-2022/        # Unity 2022 content
│       ├── unity-6/           # Unity 6 content
│       └── tuanjie-1.9/       # Tuanjie 1.9.x content
└── assets/                    # Screenshots and images
```

## Version Differences

### Unity 2022
- Standard ParticleSystem features
- Full module support

### Unity 6
- Enhanced features and improved performance
- New options: Auto Random Seed, Stop Action, Culling Mode, Ring Buffer Mode
- Improved URP/HDRP integration

### Tuanjie 1.9.x
- Based on Unity 2022 LTS
- Compatible with Unity 2022 tutorials
- Localized improvements for Chinese market

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Acknowledgments

- Unity Technologies for the amazing Particle System
- The Unity community for tutorials and resources
