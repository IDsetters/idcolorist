# Method

## Palette extraction

The browser downsamples the image, samples opaque pixels and applies k-means clustering using OKLab distance. Cluster share becomes palette weight. Results vary with lighting, camera white balance, crop and requested palette size.

## Aesthetic affinity

The demo classifier uses aggregate color features—lightness, chroma, value range, warm/cool share, muted, pastel, neon and earth-toned share—and compares them with twelve explicitly documented profiles. It does not inspect form, material, typography, iconography, period, geography or community practice. Scores are affinities, not probabilities.

## Emotional reading

The tool maps dominant hue families and palette-level features to cautious, non-clinical language. Associations are hypotheses shaped by culture, memory, material, lighting, scale and use. No inference about a person's personality, gender, mental state or cultural authenticity is made.

## Known limitations

- Color constancy and device calibration are not controlled.
- Browser sRGB is assumed.
- Similar colors may be merged by clustering.
- A single photograph may not represent an object's stable palette.
- Aesthetic interpretation requires human research beyond color.
