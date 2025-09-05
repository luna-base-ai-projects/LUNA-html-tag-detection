
import React, { forwardRef } from 'react'
import styled, { keyframes } from 'styled-components'

const CanvasContainer = styled.div`
  flex: 1;
  position: relative;
  overflow: auto;
  background: #ffffff;
`

const CanvasContent = styled.div`
  min-height: 100%;
  padding: 2rem;
  background: linear-gradient(45deg, #f8f9fa 25%, transparent 25%), 
              linear-gradient(-45deg, #f8f9fa 25%, transparent 25%), 
              linear-gradient(45deg, transparent 75%, #f8f9fa 75%), 
              linear-gradient(-45deg, transparent 75%, #f8f9fa 75%);
  background-size: 20px 20px;
  background-position: 0 0, 0 10px, 10px -10px, -10px 0px;
  position: relative;
`

const SampleContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  position: relative;
`

const HeroSection = styled.section`
  position: relative;
  height: 400px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  text-align: center;
`

const HeroImage = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.3;
`

const HeroContent = styled.div`
  position: relative;
  z-index: 1;
  padding: 2rem;
`

const ContentSection = styled.section`
  padding: 3rem 2rem;
`

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin: 3rem 0;
`

const FeatureCard = styled.div`
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1.5rem;
  text-align: center;
  transition: transform 0.2s;
  
  &:hover {
    transform: translateY(-2px);
  }
`

const FeatureImage = styled.img`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 1rem;
`

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin: 2rem 0;
  flex-wrap: wrap;
`

const StyledButton = styled.button`
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s;
  
  &.primary {
    background: #007bff;
    color: white;
    
    &:hover {
      background: #0056b3;
    }
  }
  
  &.secondary {
    background: #6c757d;
    color: white;
    
    &:hover {
      background: #545b62;
    }
  }
`

const ImageGallery = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin: 2rem 0;
`

const GalleryImage = styled.img`
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 8px;
  transition: transform 0.2s;
  
  &:hover {
    transform: scale(1.05);
  }
`

const FormSection = styled.section`
  background: #f8f9fa;
  padding: 2rem;
  border-radius: 8px;
  margin: 2rem 0;
`

const FormGroup = styled.div`
  margin-bottom: 1rem;
`

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
`

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: #007bff;
  }
`

const Textarea = styled.textarea`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  resize: vertical;
  
  &:focus {
    outline: none;
    border-color: #007bff;
  }
`

// Visual feedback overlays
const HoverHighlight = styled.div<{ top: number; left: number; width: number; height: number }>`
  position: absolute;
  top: ${props => props.top}px;
  left: ${props => props.left}px;
  width: ${props => props.width}px;
  height: ${props => props.height}px;
  border: 2px solid #007bff;
  border-radius: 4px;
  background: rgba(0, 123, 255, 0.1);
  pointer-events: none;
  z-index: 1000;
  animation: pulse 1.5s ease-in-out infinite;
`

const SelectedHighlight = styled.div<{ top: number; left: number; width: number; height: number }>`
  position: absolute;
  top: ${props => props.top}px;
  left: ${props => props.left}px;
  width: ${props => props.width}px;
  height: ${props => props.height}px;
  border: 2px solid #28a745;
  border-radius: 4px;
  background: rgba(40, 167, 69, 0.1);
  pointer-events: none;
  z-index: 999;
`

const EditingHighlight = styled.div<{ top: number; left: number; width: number; height: number }>`
  position: absolute;
  top: ${props => props.top}px;
  left: ${props => props.left}px;
  width: ${props => props.width}px;
  height: ${props => props.height}px;
  border: 2px solid #ffc107;
  border-radius: 4px;
  background: rgba(255, 193, 7, 0.1);
  pointer-events: none;
  z-index: 998;
  animation: glow 2s ease-in-out infinite;
`

const ElementTooltip = styled.div<{ top: number; left: number }>`
  position: absolute;
  top: ${props => props.top - 30}px;
  left: ${props => props.left}px;
  background: #2c3e50;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-family: 'Courier New', monospace;
  z-index: 1001;
  pointer-events: none;
  white-space: nowrap;
  
  &::after {
    content: '';
    position: absolute;
    top: 100%;
    left: 50%;
    margin-left: -5px;
    border-width: 5px;
    border-style: solid;
    border-color: #2c3e50 transparent transparent transparent;
  }
`

const pulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(0, 123, 255, 0.4);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(0, 123, 255, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(0, 123, 255, 0);
  }
`

const glow = keyframes`
  0% {
    box-shadow: 0 0 5px rgba(255, 193, 7, 0.5);
  }
  50% {
    box-shadow: 0 0 20px rgba(255, 193, 7, 0.8);
  }
  100% {
    box-shadow: 0 0 5px rgba(255, 193, 7, 0.5);
  }
`

export interface EditorCanvasProps {
  hoveredElement: HTMLElement | null
  editingElement: HTMLElement | null
  elementInfo: any
  onMouseMove: (e: React.MouseEvent) => void
  onClick: (e: React.MouseEvent) => void
}

export const EditorCanvas = forwardRef<HTMLDivElement, EditorCanvasProps>(
  ({ hoveredElement, editingElement, elementInfo, onMouseMove, onClick }, ref) => {
    const [highlightPosition, setHighlightPosition] = React.useState({ top: 0, left: 0, width: 0, height: 0 })

    React.useEffect(() => {
      if (hoveredElement) {
        const rect = hoveredElement.getBoundingClientRect()
        const canvasRect = (ref as React.RefObject<HTMLDivElement>)?.current?.getBoundingClientRect() || { left: 0, top: 0 }
        const scrollTop = (ref as React.RefObject<HTMLDivElement>)?.current?.scrollTop || 0
        const scrollLeft = (ref as React.RefObject<HTMLDivElement>)?.current?.scrollLeft || 0
        
        setHighlightPosition({
          top: rect.top - canvasRect.top + scrollTop,
          left: rect.left - canvasRect.left + scrollLeft,
          width: rect.width,
          height: rect.height
        })
      }
    }, [hoveredElement, ref])

    return (
      <CanvasContainer>
        <CanvasContent
          ref={ref}
          onMouseMove={onMouseMove}
          onClick={onClick}
        >
          <SampleContent>
            {/* Hero Section */}
            <HeroSection>
              <HeroImage 
                src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&h=400&fit=crop" 
                alt="Hero background"
              />
              <HeroContent>
                <h1>Welcome to Luna HTML Editor</h1>
                <p>A powerful web-based visual editor with auto-save functionality</p>
                <ButtonGroup>
                  <button className="primary">Get Started</button>
                  <button className="secondary">Learn More</button>
                </ButtonGroup>
              </HeroContent>
            </HeroSection>

            {/* Content Section */}
            <ContentSection>
              <h2>Key Features</h2>
              <p>Experience the power of visual editing with our comprehensive feature set.</p>
              
              <FeatureGrid>
                <FeatureCard>
                  <FeatureImage 
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=80&h=80&fit=crop" 
                    alt="Drag & Drop"
                  />
                  <h3>Drag & Drop</h3>
                  <p>Intuitive drag and drop interface for easy content creation</p>
                </FeatureCard>
                
                <FeatureCard>
                  <FeatureImage 
                    src="https://images.unsplash.com/photo-1559028006-44a26f563c3f?w=80&h=80&fit=crop" 
                    alt="Auto-save"
                  />
                  <h3>Auto-save</h3>
                  <p>Never lose your work with automatic saving functionality</p>
                </FeatureCard>
                
                <FeatureCard>
                  <FeatureImage 
                    src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=80&h=80&fit=crop" 
                    alt="Responsive"
                  />
                  <h3>Responsive Design</h3>
                  <p>Build websites that look great on all devices</p>
                </FeatureCard>
              </FeatureGrid>

              <h2>Image Gallery</h2>
              <p>Click on any text element to edit it. The system will auto-save when you click outside.</p>
              
              <ImageGallery>
                <GalleryImage src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=150&fit=crop" alt="Gallery 1" />
                <GalleryImage src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=150&fit=crop" alt="Gallery 2" />
                <GalleryImage src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=200&h=150&fit=crop" alt="Gallery 3" />
                <GalleryImage src="https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=200&h=150&fit=crop" alt="Gallery 4" />
              </ImageGallery>

              <h2>Contact Form</h2>
              <p>Try editing the form labels and text below:</p>
              
              <FormSection>
                <FormGroup>
                  <Label>Name</Label>
                  <Input type="text" placeholder="Enter your name" />
                </FormGroup>
                
                <FormGroup>
                  <Label>Email</Label>
                  <Input type="email" placeholder="Enter your email" />
                </FormGroup>
                
                <FormGroup>
                  <Label>Message</Label>
                  <Textarea rows={4} placeholder="Enter your message"></Textarea>
                </FormGroup>
                
                <ButtonGroup>
                  <button className="primary">Send Message</button>
                  <button className="secondary">Clear Form</button>
                </ButtonGroup>
              </FormSection>
            </ContentSection>
          </SampleContent>

          {/* Visual feedback overlays */}
          {hoveredElement && (
            <>
              <HoverHighlight
                top={highlightPosition.top}
                left={highlightPosition.left}
                width={highlightPosition.width}
                height={highlightPosition.height}
              />
              <ElementTooltip
                top={highlightPosition.top}
                left={highlightPosition.left}
              >
                {hoveredElement.tagName.toLowerCase()}
                {hoveredElement.id && `#${hoveredElement.id}`}
                {hoveredElement.className && `.${hoveredElement.className}`}
              </ElementTooltip>
            </>
          )}

          {editingElement && (
            <EditingHighlight
              top={highlightPosition.top}
              left={highlightPosition.left}
              width={highlightPosition.width}
              height={highlightPosition.height}
            />
          )}
        </CanvasContent>
      </CanvasContainer>
    )
  }
)

EditorCanvas.displayName = 'EditorCanvas'
