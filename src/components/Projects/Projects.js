import React, { useState } from 'react';
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Collapse,
  useTheme,
} from '@mui/material';
import projectsData from './Projects.json';
import ImageGallery from '../ImageGallery/ImageGallery';

const ProjectLinks = ({ project, extras = [] }) => {
  const links = [];
  const seen = new Set();

  Object.entries(project.links || {}).forEach(([label, url]) => {
    if (url && !seen.has(url)) {
      seen.add(url);
      links.push({ label, url });
    }
  });

  if (project.link && !seen.has(project.link)) {
    links.push({ label: project.linkLabel || 'link', url: project.link });
  }

  const items = [
    ...links.map((link) => ({ type: 'link', ...link })),
    ...extras,
  ];

  if (!items.length) return null;

  return (
    <Typography
      variant="body2"
      color="primary"
      component="div"
      sx={{ fontSize: '0.85rem', lineHeight: 1.6 }}
    >
      {items.map((item, index) => (
        <React.Fragment key={item.label}>
          {index > 0 && (
            <Box component="span" sx={{ color: 'text.secondary' }}>
              {' / '}
            </Box>
          )}
          {item.type === 'toggle' ? (
            <Box
              component="button"
              type="button"
              onClick={item.onClick}
              aria-expanded={item.active}
              sx={{
                border: 0,
                p: 0,
                background: 'none',
                color: 'inherit',
                font: 'inherit',
                cursor: 'pointer',
                fontWeight: item.active ? 700 : 400,
              }}
            >
              {item.label}
            </Box>
          ) : (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              {item.label}
            </a>
          )}
        </React.Fragment>
      ))}
    </Typography>
  );
};

const ProjectDetails = ({ bullets }) => {
  const theme = useTheme();

  return (
    <List sx={{ p: 0, pt: 1 }}>
      {bullets.map((bullet, index) => (
        <ListItem key={index} sx={{ p: 0, mb: 0.1 }}>
          <ListItemIcon sx={{ minWidth: 20, mt: 0.5 }}>
            <Box
              sx={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                bgcolor: theme.palette.text.secondary,
              }}
            />
          </ListItemIcon>
          <ListItemText
            primary={
              <Typography
                variant="body2"
                sx={{
                  color: theme.palette.text.secondary,
                  fontSize: '1rem',
                  lineHeight: 1.6,
                }}
              >
                {bullet}
              </Typography>
            }
          />
        </ListItem>
      ))}
    </List>
  );
};

const ProjectItem = ({ project }) => {
  const [showDetails, setShowDetails] = useState(false);
  const bullets = project.bullets || [];

  return (
    <Box
      sx={{
        minWidth: 0,
        overflow: 'hidden',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
      }}
    >
      <Box sx={{ p: 1 }}>
        <ImageGallery images={project.images} title={project.title} variant="fluid" />
      </Box>
      <Box sx={{ p: 2 }}>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="subtitle1" fontWeight={600} sx={{ lineHeight: 1.35, mb: 0.5 }}>
            {project.title}
          </Typography>
          {project.category && (
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                width: 'fit-content',
                px: 1.25,
                py: 0.3,
                mb: 1,
                borderRadius: 999,
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Typography
                variant="caption"
                color="text.secondary"
                fontWeight={500}
                sx={{ fontSize: '0.72rem' }}
              >
                {project.category}
              </Typography>
            </Box>
          )}
          <ProjectLinks
            project={project}
            extras={
              bullets.length
                ? [{
                    type: 'toggle',
                    label: 'details',
                    active: showDetails,
                    onClick: () => setShowDetails((open) => !open),
                  }]
                : []
            }
          />
          {project.description && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1, fontSize: '0.88rem', lineHeight: 1.55 }}>
              {project.description}
            </Typography>
          )}
          <Collapse in={showDetails} timeout="auto" unmountOnExit>
            <ProjectDetails bullets={bullets} />
          </Collapse>
        </Box>
      </Box>
    </Box>
  );
};

const Projects = () => (
  <Box mb={4}>
    <Typography variant="h5" fontWeight="medium" mb={0}>Projects</Typography>
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
        gap: 2,
        pt: 1,
      }}
    >
      {projectsData.map((project, index) => (
        <ProjectItem key={index} project={project} />
      ))}
    </Box>
  </Box>
);

export default Projects;
